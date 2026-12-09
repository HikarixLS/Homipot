import { useState } from 'react';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { STORE_INFO } from '../data/homipotData';

export default function ContactSection({ onNotify }) {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      setError('Vui lòng điền đầy đủ họ tên, số điện thoại và nội dung tư vấn.');
      return;
    }

    const subject = encodeURIComponent(`Tư vấn HomiPot - ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Họ tên: ${form.name.trim()}\nSố điện thoại: ${form.phone.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${STORE_INFO.email}?subject=${subject}&body=${body}`;
    setError('');
    onNotify('Đã mở ứng dụng email để gửi yêu cầu tư vấn.');
  };

  return (
    <section className="bg-[#FAF6F0] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-[#EBF3E8] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#2D5A27]">
            HomiPot luôn sẵn sàng lắng nghe
          </span>
          <h1 className="mt-3 font-serif text-3xl font-bold text-[#231F1B] sm:text-4xl">
            Liên hệ & tư vấn
          </h1>
          <p className="mt-3 text-[#52483F]">
            Cần chọn mẫu quà, kiểm tra đơn hàng hoặc tư vấn số lượng lớn? Hãy kết nối với cửa hàng.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 rounded-3xl border border-[#DFD2C1] bg-white p-6 sm:p-8">
            <a
              href={STORE_INFO.phoneHref}
              className="flex items-center gap-4 rounded-2xl bg-[#FAF6F0] p-4 transition-colors hover:bg-[#EBF3E8]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF3E8] text-[#2D5A27]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-[#75685C]">Hotline</span>
                <strong className="text-[#231F1B]">{STORE_INFO.phoneDisplay}</strong>
              </span>
            </a>
            <a
              href={STORE_INFO.emailHref}
              className="flex items-center gap-4 rounded-2xl bg-[#FAF6F0] p-4 transition-colors hover:bg-[#EBF3E8]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5E8DA] text-[#8C5A3C]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-[#75685C]">Email</span>
                <strong className="break-all text-[#231F1B]">{STORE_INFO.email}</strong>
              </span>
            </a>
            <div className="flex items-center gap-4 rounded-2xl bg-[#FAF6F0] p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF3E8] text-[#2D5A27]">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-[#75685C]">Thời gian hoạt động</span>
                <strong className="text-sm text-[#231F1B]">{STORE_INFO.hours}</strong>
              </span>
            </div>
            <div className="flex items-center gap-4 rounded-2xl bg-[#FAF6F0] p-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5E8DA] text-[#8C5A3C]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-[#75685C]">Địa chỉ cửa hàng</span>
                <strong className="text-sm text-[#231F1B]">
                  Cửa hàng trực tuyến, giao hàng toàn quốc; vui lòng liên hệ để xác nhận địa chỉ tư vấn.
                </strong>
              </span>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-[#DFD2C1] bg-white p-6 sm:p-8"
          >
            <h2 className="font-serif text-xl font-bold text-[#231F1B]">
              Gửi yêu cầu tư vấn nhanh
            </h2>
            <p className="mt-1 text-sm text-[#75685C]">
              Biểu mẫu sẽ mở ứng dụng email để gửi nội dung đến HomiPot.
            </p>
            <div className="mt-5 space-y-4">
              <label className="block text-sm font-semibold text-[#231F1B]">
                Họ và tên
                <input
                  required
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] px-3.5 py-3 font-normal focus:border-[#2D5A27] focus:outline-none focus:ring-2 focus:ring-[#2D5A27]/15"
                />
              </label>
              <label className="block text-sm font-semibold text-[#231F1B]">
                Số điện thoại
                <input
                  required
                  type="tel"
                  value={form.phone}
                  onChange={(event) => setForm({ ...form, phone: event.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] px-3.5 py-3 font-normal focus:border-[#2D5A27] focus:outline-none focus:ring-2 focus:ring-[#2D5A27]/15"
                />
              </label>
              <label className="block text-sm font-semibold text-[#231F1B]">
                Nội dung cần tư vấn
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  className="mt-1.5 w-full resize-y rounded-xl border border-[#DFD2C1] bg-[#FAF6F0] px-3.5 py-3 font-normal focus:border-[#2D5A27] focus:outline-none focus:ring-2 focus:ring-[#2D5A27]/15"
                />
              </label>
              {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
              <button
                type="submit"
                className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#2D5A27] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#23471E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2D5A27] focus-visible:ring-offset-2"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Gửi yêu cầu tư vấn
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
