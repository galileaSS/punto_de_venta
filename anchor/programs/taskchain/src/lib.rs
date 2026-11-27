use anchor_lang::prelude::*;

declare_id!("11111111111111111111111111111111");

#[program]
pub mod taskchain {
    use super::*;

    pub fn crear_tarea(ctx: Context<CrearTarea>, titulo: String) -> Result<()> {
        let tarea = &mut ctx.accounts.tarea;
        tarea.autor = ctx.accounts.autor.key();
        tarea.titulo = titulo;
        tarea.completada = false;
        Ok(())
    }

    pub fn completar_tarea(ctx: Context<ModificarTarea>) -> Result<()> {
        let tarea = &mut ctx.accounts.tarea;
        require!(!tarea.completada, ErrorTarea::YaCompletada);
        tarea.completada = true;
        Ok(())
    }

    pub fn cerrar_tarea(ctx: Context<CerrarTarea>) -> Result<()> {
        let tarea = &ctx.accounts.tarea;
        require!(tarea.completada, ErrorTarea::NoCompletada);
        Ok(())
    }
}

#[account]
pub struct Tarea {
    pub autor: Pubkey,
    pub titulo: String,
    pub completada: bool,
}

#[derive(Accounts)]
#[instruction(titulo: String)]
pub struct CrearTarea<'info> {
    #[account(
        init,
        payer =
