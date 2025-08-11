// Tambahkan sebuah fitur login dan juga testing pada Halaman Login Website
describe('Halaman Login', () => {
  beforeEach(() => {
    // Mengunjungi halaman login sebelum setiap tes
    cy.visit('http://localhost:3000/login'); 
  });

  it('Harus berhasil login dengan kredensial yang valid', () => {
    // Memasukkan username dan password
    cy.get('input[name="username"]').type('user@example.com');
    cy.get('input[name="password"]').type('password123');

    // Menekan tombol login
    cy.get('form').submit();

    // Memverifikasi bahwa navigasi berhasil ke halaman dashboard
    cy.url().should('include', '/dashboard');
    cy.contains('Selamat Datang, user!').should('be.visible');
  });

  it('Harus menampilkan pesan error untuk kredensial yang tidak valid', () => {
    // Memasukkan kredensial yang salah
    cy.get('input[name="username"]').type('salah@example.com');
    cy.get('input[name="password"]').type('salah_password');

    // Menekan tombol login
    cy.get('form').submit();

    // Memverifikasi bahwa URL tidak berubah dan pesan error terlihat
    cy.url().should('include', '/login');
    cy.contains('Username atau password salah.').should('be.visible');
  });
});
