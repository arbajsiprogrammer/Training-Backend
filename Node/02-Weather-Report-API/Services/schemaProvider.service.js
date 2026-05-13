import Joi from "joi";

const schema = Joi.object({
  url: Joi.string().min(3).max(100).required(),
  city: Joi.string().min(2).max(100).required(),
});

export default schema;
