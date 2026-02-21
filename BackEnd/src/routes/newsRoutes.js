const express = require("express");
const Article = require("../models/Article");
const router = express.Router();
// get the news with sort ,filter, pagination, search
router.get("/news", async (req, res) => {
  try {
    const {
      category,
      language,
      country,
      author,
      startDate,
      endDate,
      contentType,
      search,
      page = 1,
      limit = 10,
    } = req.query;

    let query = {};

    if (category) query.category = { $in: [category] };
    if (language) query.language = language;
    if (country) query.country = country;
    if (author) query.author = { $regex: author, $options: "i" };
    if (contentType) query.contentType = contentType;

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (startDate || endDate) {
      query.pubDate = {};
      if (startDate) query.pubDate.$gte = new Date(startDate);
      if (endDate) query.pubDate.$lte = new Date(endDate);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const total = await Article.countDocuments(query);
    const news = await Article.find(query)
      .sort({ pubDate: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.json({
      success: true,
      total,
      currentPage: parseInt(page),
      totalPages: Math.ceil(total / limit),
      count: news.length,
      data: news,
    });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});
// GET: /api/news/trending
router.get("/news/trending", async (req, res) => {
  try {
    // top news
    const oneDayAgo = new Date();
    oneDayAgo.setDate(oneDayAgo.getDate() - 1);

    const trendingNews = await Article.find({
      pubDate: { $gte: oneDayAgo },
    })
      .sort({ pubDate: -1 })
      .limit(10);

    res.json({ success: true, data: trendingNews });
  } catch (error) {
    res.status(500).json({ success: false, message: "Trending fetch failed" });
  }
});

module.exports = router;
