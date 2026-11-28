class Email {
  kirim(penerima, pesan) {
    console.log(`[Email] Ke ${penerima}@mail.com: ${pesan}`);
  }
}

class SMS {
  kirim(penerima, pesan) {
    let pesanTerpotong = pesan;
    if (pesan.length > 20) {
      pesanTerpotong = pesan.substring(0, 20) + "...";
    }
    console.log(`[SMS] Ke ${penerima}: ${pesanTerpotong}`);
  }
}

class Push {
  kirim(penerima, pesan) {
    console.log(`[Push] ${penerima} -> ${pesan.toUpperCase()}`);
  }
}

class NotifikasiFactory {
  buat(jenis) {
    const jenisClean = jenis.toLowerCase().trim();
    if (jenisClean === "email") return new Email();
    if (jenisClean === "sms") return new SMS();
    if (jenisClean === "push") return new Push();
    throw new Error(`Jenis notifikasi "${jenis}" tidak dikenal`);
  }
}

const factory = new NotifikasiFactory();
["email", " SMS ", "Push"].forEach((j) =>
  factory.buat(j).kirim("andi", "Tagihan Anda jatuh tempo besok")
);

try {
  factory.buat("fax");
} catch (e) {
  console.log("Error:", e.message);
}

console.log(factory.buat("EMAIL") instanceof Email);