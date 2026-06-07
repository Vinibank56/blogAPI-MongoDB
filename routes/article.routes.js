const express = require ("express");
const router = express.Router();
const {postArticle, getAllArticle, getArticleById, updateArticleById, deleteArticleById, searchArticles } = require("../controllers/article.controller.js");

router.post("/articles", postArticle);

router.get("/articles", getAllArticle);

router.get("/articles/search", searchArticles);

router.get("/articles/:id", getArticleById);

router.patch("/articles/:id", updateArticleById);

router.delete("/articles/:id", deleteArticleById);

module.exports = router;