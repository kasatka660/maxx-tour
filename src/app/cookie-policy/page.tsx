import type { Metadata } from "next";
import ResetConsentButton from "../../components/cookie-banner/ResetConsentButton";
import "./cookie-policy.css";

const title = "Политика обработки файлов cookie — MaxxTour.by";
const description =
  "Какие файлы cookie и похожие технологии используются на сайте MaxxTour.by, зачем они нужны и как ими управлять.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cookie-policy" },
  openGraph: {
    type: "website",
    siteName: "MaxxTour.by",
    title,
    description,
    url: "/cookie-policy",
    images: ["/og-logo.png"],
  },
};

// Static legal page. Keep the cookie list in sync with what the site actually
// loads: today that is the consent flag below plus the Yandex Maps and
// Tourvisor embeds. Adding analytics or another embed means updating section 2.
export default function CookiePolicyPage() {
  return (
    <div className="cookie-policy">
      <article className="container cookie-policy__article">
        <h1>Политика обработки файлов cookie</h1>
        <p className="cookie-policy__meta">Редакция от 1 января 2027 г.</p>

        <p>
          Эта политика объясняет, какие файлы cookie и похожие технологии
          используются на сайте maxxtour.by, зачем они нужны и как вы можете ими
          управлять.
        </p>
        <p>
          Оператор сайта — ИП Сикорская Наталья Александровна, УНП 193880975,
          адрес: 220116, г. Минск, пр. газеты Правды, 1.
        </p>

        <h2>1. Что такое файлы cookie</h2>
        <p>
          Файлы cookie — это небольшие текстовые файлы, которые сайт сохраняет в
          вашем браузере. Они помогают сайту работать корректно и запоминать
          ваши настройки. Похожим образом работает локальное хранилище браузера
          (localStorage).
        </p>

        <h2>2. Какие файлы cookie мы используем</h2>
        <p>
          Сам сайт не использует файлы cookie для рекламы или аналитики.
          Используются только:
        </p>

        <div className="cookie-policy__table-wrap">
          <table className="cookie-policy__table">
            <thead>
              <tr>
                <th scope="col">Что</th>
                <th scope="col">Кто устанавливает</th>
                <th scope="col">Зачем</th>
                <th scope="col">Срок хранения</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  Запись о согласии
                  <br />
                  <code>maxxtour-cookie-consent</code>
                </td>
                <td>MaxxTour.by (локальное хранилище браузера)</td>
                <td>
                  Запоминает ваш выбор (принять или отклонить cookie), чтобы не
                  показывать уведомление повторно.
                </td>
                <td>До очистки данных браузера</td>
              </tr>
              <tr>
                <td>Яндекс Карты</td>
                <td>Яндекс (сторонний сервис)</td>
                <td>
                  Работа встроенной карты в разделе «Контакты». Карта
                  загружается только после вашего согласия.
                </td>
                <td>
                  Определяется Яндексом —{" "}
                  <a
                    href="https://yandex.ru/legal/cookies_policy/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    политика Яндекса
                  </a>
                </td>
              </tr>
              <tr>
                <td>Поиск туров</td>
                <td>Tourvisor (сторонний сервис)</td>
                <td>
                  Работа модуля поиска туров: параметры поиска и показ
                  результатов.
                </td>
                <td>Определяется сервисом Tourvisor</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Сторонние сервисы устанавливают свои файлы cookie по собственным
          правилам. Мы не получаем доступа к этим файлам.
        </p>

        <h2>3. Как управлять файлами cookie</h2>
        <p>
          Вы можете в любой момент удалить или заблокировать файлы cookie в
          настройках браузера. Учтите, что после этого карта и поиск туров могут
          работать некорректно.
        </p>
        <p>
          Если вы отклонили файлы cookie, Яндекс Карта не загружается — вместо
          неё можно открыть адрес на сайте Яндекс Карт. Модуль поиска туров
          нужен для работы сервиса и загружается всегда. Чтобы снова увидеть
          уведомление о cookie и изменить свой выбор, нажмите кнопку ниже.
        </p>
        <ResetConsentButton className="cookie-policy__reset" />

        <h2>4. Изменения политики</h2>
        <p>
          Мы можем обновлять эту политику, например при подключении новых
          сервисов. Актуальная редакция всегда опубликована на этой странице.
        </p>

        <h2>5. Контакты</h2>
        <p>
          Если у вас есть вопросы об обработке файлов cookie, позвоните нам по
          телефону <a href="tel:+375447362807">+375 (44) 736-28-07</a> или
          напишите в мессенджер, указанный в разделе «Контакты».
        </p>
      </article>
    </div>
  );
}
