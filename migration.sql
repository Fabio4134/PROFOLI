-- Script de Migração para Supabase (Banco de Dados)
-- Este script permite que temas sejam adicionados sem anexar arquivos, 
-- removendo a obrigatoriedade de preenchimento dos campos file_url e file_type.

ALTER TABLE themes 
ALTER COLUMN file_url DROP NOT NULL,
ALTER COLUMN file_type DROP NOT NULL,
ALTER COLUMN speaker DROP NOT NULL,
ALTER COLUMN event_date DROP NOT NULL;

-- Observação: Se você não puder executar este script, o sistema continuará 
-- funcionando usando strings vazias ('') como fallback, mas o ideal é 
-- permitir valores NULL.
