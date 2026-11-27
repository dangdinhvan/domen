const SOLUTIONS = {
  "tru-cot": {
    pill: "Ưu tiên hàng đầu cho người có thu nhập chính",
    title: "Bảo hiểm Nhân thọ & Bảo vệ Thu nhập Trụ cột",
    desc: "Đảm bảo nguồn tài chính thay thế tương đương 5–10 năm chi phí sinh hoạt của gia đình nếu người trụ cột gặp biến cố lớn, giúp con cái tiếp tục học hành và không để lại gánh nặng nợ.",
    bullets: [
      "Bảo vệ sinh mạng & thương tật toàn bộ vĩnh viễn giá trị cao.",
      "Tích hợp quyền lợi Bệnh hiểm nghèo giai đoạn sớm & giai đoạn sau.",
      "Miễn đóng phí khi người trụ cột không may gặp rủi ro nặng."
    ],
    metrics: [
      { label: "Mức bảo vệ khuyến nghị", value: "5 – 10 năm chi phí gia đình" },
      { label: "Ngân sách tối ưu", value: "10% – 15% thu nhập năm" },
      { label: "Đối tượng phù hợp", value: "Vợ chồng trẻ, gia đình có con nhỏ, người đang vay mua nhà" }
    ],
    prefill: "Bảo vệ Trụ cột & Gia đình"
  },
  "suc-khoe": {
    pill: "An tâm tiếp cận y tế chất lượng cao",
    title: "Thẻ Chăm sóc Sức khỏe & Bảo lãnh Viện phí",
    desc: "Giảm gánh nặng chi phí điều trị nội trú, ngoại trú và phẫu thuật tại các bệnh viện công tuyến đầu hoặc bệnh viện quốc tế mà không phải rút tiền tiết kiệm.",
    bullets: [
      "Bảo lãnh viện phí trực tiếp tại hệ thống bệnh viện liên kết rộng khắp.",
      "Chi trả chi phí giường bệnh, phẫu thuật, thuốc men và chăm sóc đặc biệt.",
      "Linh hoạt lựa chọn hạn mức cho từng thành viên trong gia đình."
    ],
    metrics: [
      { label: "Hạn mức bảo vệ y tế", value: "250 triệu – 2+ tỷ / năm" },
      { label: "Phạm vi điều trị", value: "Bệnh viện công, tư nhân & quốc tế" },
      { label: "Đối tượng phù hợp", value: "Trẻ nhỏ, người trưởng thành muốn nâng cấp dịch vụ y tế" }
    ],
    prefill: "Chăm sóc Sức khỏe & Y tế"
  },
  "tich-luy": {
    pill: "Kỷ luật tài chính cho tương lai dài hạn",
    title: "Quỹ Học vấn cho Con & Quỹ Hưu trí An nhàn",
    desc: "Kết hợp bảo vệ rủi ro với tích lũy có kỷ luật dài hạn, giúp bạn chủ động chuẩn bị nguồn tài chính cho đại học của con hoặc tuổi hưu độc lập không phụ thuộc.",
    bullets: [
      "Tách biệt quỹ mục tiêu dài hạn khỏi chi tiêu ngắn hạn hằng ngày.",
      "Duy trì tính bảo vệ ngay cả trong giai đoạn tích lũy.",
      "Minh bạch dòng tiền dự kiến và các mốc rút tiền linh hoạt."
    ],
    metrics: [
      { label: "Thời gian tích lũy", value: "10 – 20 năm bền vững" },
      { label: "Mục tiêu chính", value: "Học vấn đại học / Hưu trí độc lập" },
      { label: "Đối tượng phù hợp", value: "Cha mẹ có con nhỏ, người đi làm từ 28–45 tuổi" }
    ],
    prefill: "Quỹ Học vấn & Hưu trí"
  },
  "ra-soat": {
    pill: "Dịch vụ hỗ trợ miễn phí 100%",
    title: "Rà soát & Tối ưu Hợp đồng Bảo hiểm Hiện có",
    desc: "Đọc lại toàn bộ hợp đồng bạn đã tham gia để tóm tắt quyền lợi thực tế, phát hiện điểm thiếu hụt hoặc chồng chéo và kiểm tra điều khoản loại trừ quan trọng.",
    bullets: [
      "Tóm tắt dễ hiểu trên 1 trang giấy mọi quyền lợi bạn đang sở hữu.",
      "Kiểm tra xem số tiền bảo vệ hiện tại có còn phù hợp với thu nhập mới.",
      "Không chèo kéo hủy hợp đồng cũ gây thiệt hại cho khách hàng."
    ],
    metrics: [
      { label: "Chi phí rà soát", value: "Hoàn toàn miễn phí" },
      { label: "Thời gian thực hiện", value: "30 phút trao đổi 1-1" },
      { label: "Đối tượng phù hợp", value: "Người đã mua bảo hiểm nhưng chưa hiểu rõ quyền lợi" }
    ],
    prefill: "Rà soát Hợp đồng cũ"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const backToTop = document.getElementById("backToTop");
  const yearNow = document.getElementById("yearNow");
  if (yearNow) yearNow.textContent = String(new Date().getFullYear());

  // Scroll state for sticky header & back-to-top
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 24);
    if (backToTop) backToTop.hidden = y < 420;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  menuToggle?.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    if (mobileNav) mobileNav.hidden = isExpanded;
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle?.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });

  // Reveal on scroll
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Solution Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const solutionPanel = document.getElementById("solutionPanel");

  const renderSolution = (key) => {
    const data = SOLUTIONS[key];
    if (!data || !solutionPanel) return;

    solutionPanel.innerHTML = `
      <div class="solution-grid">
        <div class="solution-info">
          <span class="solution-pill">${data.pill}</span>
          <h3>${data.title}</h3>
          <p>${data.desc}</p>
          <ul class="solution-list">
            ${data.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
          <a href="#lien-he" class="btn btn-primary" data-prefill="${data.prefill}">
            Tư vấn giải pháp này
          </a>
        </div>
        <div class="solution-metrics">
          ${data.metrics
            .map(
              (m) => `
            <div class="metric-box">
              <span>${m.label}</span>
              <strong>${m.value}</strong>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderSolution(btn.dataset.tab);
    });
  });

  // Prefill contact form when clicking solution CTA
  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-prefill]");
    if (!target) return;
    const needSelect = document.getElementById("need");
    if (needSelect) {
      needSelect.value = target.dataset.prefill;
    }
  });

  // Protection Fund Estimator
  const monthlyExpense = document.getElementById("monthlyExpense");
  const protectYears = document.getElementById("protectYears");
  const debtAmount = document.getElementById("debtAmount");

  const expenseVal = document.getElementById("expenseVal");
  const yearsVal = document.getElementById("yearsVal");
  const debtVal = document.getElementById("debtVal");
  const totalFundEl = document.getElementById("totalFund");
  const livingFundEl = document.getElementById("livingFund");
  const yearsSummaryEl = document.getElementById("yearsSummary");
  const suggestedBudgetEl = document.getElementById("suggestedBudget");
  const applyCalcBtn = document.getElementById("applyCalcBtn");

  const formatMoneyTrieu = (trieu) => {
    if (trieu >= 1000) {
      const ty = (trieu / 1000).toFixed(2).replace(".", ",").replace(/,00$/, "");
      return `${ty} tỷ VNĐ`;
    }
    return `${trieu.toLocaleString("vi-VN")} triệu VNĐ`;
  };

  const updateCalc = () => {
    if (!monthlyExpense || !protectYears || !debtAmount) return;
    const exp = Number(monthlyExpense.value);
    const yrs = Number(protectYears.value);
    const debt = Number(debtAmount.value);

    const livingTrieu = exp * 12 * yrs;
    const totalTrieu = livingTrieu + debt;
    const minBudget = Math.round(exp * 12 * 0.1);
    const maxBudget = Math.round(exp * 12 * 0.15);

    if (expenseVal) expenseVal.textContent = `${exp} triệu đ`;
    if (yearsVal) yearsVal.textContent = `${yrs} năm`;
    if (debtVal) debtVal.textContent = debt >= 1000 ? `${(debt / 1000).toFixed(1).replace(".", ",")} tỷ đ` : `${debt} triệu đ`;

    if (totalFundEl) totalFundEl.textContent = formatMoneyTrieu(totalTrieu);
    if (livingFundEl) livingFundEl.textContent = formatMoneyTrieu(livingTrieu).replace(" VNĐ", "");
    if (yearsSummaryEl) yearsSummaryEl.textContent = String(yrs);
    if (suggestedBudgetEl) suggestedBudgetEl.textContent = `${minBudget} – ${maxBudget} triệu`;
  };

  [monthlyExpense, protectYears, debtAmount].forEach((input) => {
    input?.addEventListener("input", updateCalc);
  });
  updateCalc();

  applyCalcBtn?.addEventListener("click", () => {
    const messageEl = document.getElementById("message");
    const needEl = document.getElementById("need");
    if (needEl) needEl.value = "Bảo vệ Trụ cột & Gia đình";
    if (messageEl && totalFundEl && suggestedBudgetEl) {
      messageEl.value = `Tôi vừa ước tính quỹ bảo vệ khoảng ${totalFundEl.textContent} (ngân sách tham khảo ${suggestedBudgetEl.textContent}/năm). Nhờ Đỗ Mến thiết kế bảng minh họa chi tiết giúp tôi.`;
    }
    document.getElementById("lien-he")?.scrollIntoView({ behavior: "smooth" });
    document.getElementById("fullName")?.focus();
  });

  // FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const content = trigger.nextElementSibling;
      trigger.setAttribute("aria-expanded", String(!expanded));
      if (content) content.hidden = expanded;
    });
  });

  // Netlify Forms AJAX Submission
  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const formFeedback = document.getElementById("formFeedback");

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!formFeedback || !submitBtn) return;

    const phoneInput = document.getElementById("phone");
    const phoneDigits = (phoneInput?.value || "").replace(/\D/g, "");
    if (phoneDigits.length < 9 || phoneDigits.length > 11) {
      formFeedback.hidden = false;
      formFeedback.className = "form-feedback error";
      formFeedback.textContent = "Vui lòng nhập số điện thoại hoặc Zalo hợp lệ (9–11 chữ số).";
      phoneInput?.focus();
      return;
    }

    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Đang gửi thông tin...";

    try {
      const formData = new FormData(contactForm);
      const encoded = new URLSearchParams(formData).toString();

      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      formFeedback.hidden = false;
      formFeedback.className = "form-feedback success";
      formFeedback.textContent =
        "Cảm ơn bạn đã gửi thông tin! Đỗ Mến đã nhận được yêu cầu và sẽ liên hệ lại với bạn sớm nhất.";
      contactForm.reset();
    } catch {
      formFeedback.hidden = false;
      formFeedback.className = "form-feedback error";
      formFeedback.textContent =
        "Gửi biểu mẫu chưa thành công (nếu bạn đang chạy thử trên máy cục bộ chưa qua Netlify, tính năng Netlify Forms sẽ tự động hoạt động sau khi deploy).";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
});
