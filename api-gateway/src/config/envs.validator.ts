import 'dotenv/config';
import * as Joi from 'joi';

const envSchema = Joi.object({
  PORT: Joi.number().default(3000),
  HOST: Joi.string().default('localhost'),
  NATS_SERVER: Joi.string().required(),
}).unknown(true);

const { error, value } = envSchema.validate(process.env);

if (error) {
  throw new Error(`Error de validación de variables de entorno: ${error.message}`);
}

export const envVars = {
  PORT: value.PORT,
  HOST: value.HOST,
  NATS_SERVER: value.NATS_SERVER,
};
