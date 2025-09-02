describe("Produto", () => {
    beforeEach(() => {
        cy.visit("http://127.0.0.1:5500/produto.html")
    })

    it("Adicionar produto ao carrinho", () => {
        cy.get("#nome").type("Notebook")
        cy.get("#descricao").type("é um notebook potente fiote")
        cy.get("#categoria").type("informatica")

        cy.get("button").click()
        cy.get("#mensagem").should("contain", "Produto cadastrado com sucesso")
    })
});