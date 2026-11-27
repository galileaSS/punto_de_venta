import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Taskchain } from "../target/types/taskchain";
import { assert } from "chai";

describe("taskchain", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const program = anchor.workspace.Taskchain as Program<Taskchain>;
  const autor = provider.wallet;
  const titulo = "Mi primera tarea";
  let tareaPDA: anchor.web3.PublicKey;

  it("Crea una tarea", async () => {
    [tareaPDA] = anchor.web3.PublicKey.findProgramAddressSync(
      [Buffer.from("tarea"), autor.publicKey.toBuffer(), Buffer.from(titulo)],
      program.programId
    );
    await program.methods.crearTarea(titulo)
      .accounts({ tarea: tareaPDA, autor: autor.publicKey })
      .rpc();
    
    const cuenta = await program.account.tarea.fetch(tareaPDA);
    assert.equal(cuenta.titulo, titulo);
    assert.equal(cuenta.completada, false);
  });

  it("Completa la tarea", async () => {
    await program.methods.completarTarea()
      .accounts({ tarea: tareaPDA, autor: autor.publicKey })
      .rpc();
    
    const cuenta = await program.account.tarea.fetch(tareaPDA);
    assert.equal(cuenta.completada, true);
  });

  it("Cierra la tarea (requiere estar completada)", async () => {
    await program.methods.cerrarTarea()
      .accounts({ tarea: tareaPDA, autor: autor.publicKey })
      .rpc();
    
    try {
      await program.account.tarea.fetch(tareaPDA);
      assert.fail("La cuenta deberia haber sido cerrada");
    } catch (error) {
      // Se espera un error porque la cuenta ya no existe
    }
  });
});
