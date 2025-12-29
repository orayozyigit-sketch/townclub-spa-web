"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Üyelik ücretleri nasıl belirleniyor?",
    answer:
      "Üyelik ücretleri seçtiğiniz pakete ve süreye göre değişiklik gösterir. Detaylı bilgi için iletişim sayfamızdan bize ulaşabilir veya tesislerimizi ziyaret edebilirsiniz.",
  },
  {
    question: "Hangi saatler arasında açıksınız?",
    answer:
      "Tesislerimiz hafta içi 07:00 - 23:00, hafta sonu 10:00 - 22:00 saatleri arasında hizmet vermektedir. Özel programlar ve grup dersleri için rezervasyon yapmanız gerekmektedir.",
  },
  {
    question: "İlk kez geliyorum, ne yapmalıyım?",
    answer:
      "İlk ziyaretinizde ücretsiz tesis turu ve fitness değerlendirmesi yapıyoruz. Rezervasyon için iletişim sayfamızdan bize ulaşabilir veya tesislerimizi ziyaret edebilirsiniz.",
  },
  {
    question: "Personel training hizmeti nasıl çalışır?",
    answer:
      "Personel training hizmetimizde, size özel antrenör eşliğinde kişiselleştirilmiş programlar hazırlanır. İlk görüşmede hedefleriniz belirlenir ve size uygun program oluşturulur.",
  },
  {
    question: "Diyetisyen hizmeti dahil mi?",
    answer:
      "Diyetisyen hizmeti ayrı bir paket olarak sunulmaktadır. Ancak bazı üyelik paketlerimizde diyetisyen danışmanlığı dahildir. Detaylı bilgi için iletişime geçebilirsiniz.",
  },
  {
    question: "Spa ve masaj hizmetleri için rezervasyon gerekli mi?",
    answer:
      "Evet, Spa ve masaj hizmetlerimiz için önceden rezervasyon yapmanız gerekmektedir. Rezervasyon için telefon veya online sistemimizi kullanabilirsiniz.",
  },
  {
    question: "Havuz kullanımı için özel bir ücret var mı?",
    answer:
      "Havuz kullanımı üyelik paketinize dahildir. Ancak yüzme dersleri ve özel programlar için ek ücret uygulanmaktadır.",
  },
  {
    question: "Üyelik iptal edebilir miyim?",
    answer:
      "Evet, üyeliğinizi sözleşme koşullarına göre iptal edebilirsiniz. İptal işlemleri için en az 30 gün önceden bildirim yapmanız gerekmektedir.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section className="faq-hero">
        <div className="container">
          <h1>Sık Sorulan Sorular</h1>
          <p>Merak ettiklerinizin cevapları burada</p>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`faq-item ${openIndex === index ? "active" : ""}`}
              >
                <button
                  className="faq-question"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span>{faq.question}</span>
                  <span className="faq-icon">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </button>
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

