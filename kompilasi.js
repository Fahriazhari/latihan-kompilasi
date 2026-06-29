let input = 5; //ubah menjadi 5 agar berhasil

try {
    let angka = parseInt(input);
    if (isNaN(angka)) {
        throw new Error("Input harus berupa angak!");
    }
    console.log("kuadrat", angka * angka);
} catch (e) {
    console.error("Terjadi Kesalahan:", e.message);
}