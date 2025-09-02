describe("Login", () => {
    beforeEach(() => {
        cy.visit("http://127.0.0.1:5500/index.html")
    })

    it("Login com sucesso", () => {
        cy.get("#username").type("admin")
        cy.get("#password").type("admin123")
        cy.get("button").click()
        cy.get("#message").should("contain", "Login successful!")
    })
    it("Login com falha", () => {
        cy.get("#username").type("admin")
        cy.get("#password").type("wrongpassword")
        cy.get("button").click()
        cy.get("#message").should("contain", "Invalid username or password.")
    })
});