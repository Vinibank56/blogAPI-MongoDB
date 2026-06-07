
const Joi = require("joi");
const articleModel = require("../models/article.model.js");

const postArticle = async (req, res, next)=>{

    const articleSchema = Joi.object({
        title: Joi.string().min(5).required(),
        content: Joi.string().min(20).required(),
        author: Joi.string().optional().default("Guest"),
        comment: Joi.string().optional().default(""),
        summary: Joi.string().optional().default(""),
    });

    const {error, value} = articleSchema.validate(req.body);

    if (error){
       return res.status(400).json("please provide article title and content"); 
    }

    try{
        const {title, content, author, comment, summary} = value;
        const newArticle = new articleModel({title, content, author, comment,summary});
        await newArticle.save();

        return res.status(201).json({
            message: "Article created",
            data: newArticle
        });

    }catch(error){
        console.error(error);
        next(error);
    }
}

const getAllArticle = async (req, res, next)=>{

    const {limit=10, page=1} = req.query;
    const skip = (page -1) * limit;
    try{

        const articles = await articleModel.find({})
        .sort({createdAt: -1})
        .limit(limit)
        .skip(skip);

        return res.status(200).json({
            message: 'articles fetched',
            data: articles,
        });

    }catch(error){
        console.error(error);
        next(error);
    }
};

const searchArticles = async (req, res, next) => {
  try {
    const keyword = req.query.q;   

    if (!keyword) {
      return res.status(400).json({ message: 'Missing search keyword (use ?q=...)' });
    }

    // Perform the text search
    const articles = await articleModel.find({ $text: { $search: keyword } });

    res.status(200).json(articles);
  } catch (error) {
    console.error(error);
    next(error);
  }
};

const getArticleById = async (req, res, next)=>{
    try{

        const article = await articleModel.findById(req.params.id);
        if(!article){
            return res.status(404).json({
                message: `article with id: ${req.params.id} not found`
            });
        }

        return res.status(200).json({
            message: "article found",
            data: article
        })

    }catch(error){
        console.error(error);
        next(error);
    }
};

const updateArticleById = async (req, res, next)=>{

    const articleSchema = Joi.object({
        title: Joi.string().min(5).optional(),
        content: Joi.string().min(20).optional(),
        author: Joi.string().optional().default("Guest"),
        comment: Joi.string(),
        summary: Joi.string(),
    }).min(1);

    const {error, value} = articleSchema.validate(req.body);
    console.log(value);

    if(error){
        console.log(error)
       return res.status(400).json("please provide article title and content"); 
    }
    try{

        const updatedArticle = await articleModel.findByIdAndUpdate(

            req.params.id, 
             value,
            {new: true, runValidators: true}

        );

        if(!updatedArticle){
            return res.status(404).json({
                message:`article with the id: ${req.params.id} not found. no changes made`
            })
        }

        return res.status(200).json({
            message: "article updated/changed succesfully",
            data: updatedArticle
        });

    }catch(error){
        console.error(error);
        next(error);
    }
}

const deleteArticleById = async (req, res, next)=>{
    try{

        const article = await articleModel.findByIdAndDelete(req.params.id);

        if(!article){
            return res.status(400).json({
                message: "article not found"
            });
        }

        return res.status(204).json({
            message: "article deleted successfully"
        });

    }catch(error){
        console.error(error);
        next(error);
    }
}

module.exports = {
    postArticle,
    getAllArticle,
    getArticleById,
    updateArticleById,
    deleteArticleById,
    searchArticles,
};