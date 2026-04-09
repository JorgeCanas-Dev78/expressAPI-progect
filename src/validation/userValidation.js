const { z } = require('zod');

const userCreateSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres').max(100),
  email: z.string().email('Email inválido').max(255)
});

const userUpdateSchema = z.object({
  name: z.string().min(3).max(100).optional(),
  email: z.string().email().max(255).optional()
}).refine(data => Object.keys(data).length > 0, {
  message: 'Pelo menos um campo deve ser enviado para atualização'
});

const userIdParamSchema = z.object({
  id: z.string().regex(/^\d+$/, 'ID deve ser numérico').transform(Number)
});

module.exports = {
  userCreateSchema,
  userUpdateSchema,
  userIdParamSchema
};