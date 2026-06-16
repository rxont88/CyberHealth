export const manifest = {
  screens: {
    scr_mwq4uw: { name: "Главная", route: "/", position: { "x": 0, "y": 0 }, isDefaultRow: true },
    scr_mc1iye: { name: "Фишинг и соц. инженерия", route: "/phishing", position: { "x": 160, "y": 1820 } },
    scr_fqpzuo: { name: "Дипфейки и голос", route: "/deepfakes", position: { "x": 2960, "y": 1820 } },
    scr_4lnkiu: { name: "QR-фишинг", route: "/qr-phishing", position: { "x": 1560, "y": 1820 } },
    scr_gwmhrj: { name: "Слабые пароли и 2FA", route: "/passwords", position: { "x": 160, "y": 3800 } },
    scr_3s23hx: { name: "Что о вас знают", route: "/data-exposure", position: { "x": 1560, "y": 3800 } },
    scr_zte843: { name: "Продажа устройства", route: "/device-security", position: { "x": 160, "y": 5780 } },
    scr_pd320t: { name: "Вредоносные ссылки и боты", route: "/malicious-links", position: { "x": 160, "y": 7760 } },
    scr_7ngmsx: { name: "Кража сессий и Passkeys", route: "/session-theft", position: { "x": 2960, "y": 3800 } },
    scr_awru2b: { name: "Демонстрация экрана", route: "/screen-sharing", position: { "x": 1560, "y": 5780 } },
    scr_lmyyyw: { name: "Поддельные расширения", route: "/fake-extensions", position: { "x": 1560, "y": 7760 } },
    scr_0ho8vo: { name: "Финансы: кража денег", route: "/money-theft", position: { "x": 160, "y": 9740 } },
    scr_zbzdaw: { name: "Дропперство", route: "/droppers", position: { "x": 2960, "y": 7760 } },
    scr_w7k40j: { name: "Инструкция за 5 минут", route: "/quick-guide", position: { "x": 1560, "y": 11720 } },
    scr_l2janl: { name: "Чек-лист Telegram", route: "/telegram-checklist", position: { "x": 160, "y": 13700 } },
    scr_dd57id: { name: "Чек-лист ВКонтакте", route: "/vk-checklist", position: { "x": 1560, "y": 13700 } },
    scr_a65ycv: { name: "Чек-лист Одноклассники", route: "/ok-checklist", position: { "x": 2960, "y": 13700 } },
    scr_3j8kzs: { name: "Чек-лист Mail.ru", route: "/mail-checklist", position: { "x": 4360, "y": 13700 } },
    scr_b2oyyc: { name: "Аккаунт взломали", route: "/hacked-account", position: { "x": 160, "y": 11720 } },
    scr_a581cc: { name: "Полезные ресурсы", route: "/resources", position: { "x": 160, "y": 15680 } },
    scr_6j0hh1: { name: "Словарь", route: "/glossary", position: { "x": 1560, "y": 15680 } }
  },
  sections: {
    sec_2pw8kc: { name: "Phishing & Social Engineering", x: 0, y: 1600, width: 4320, height: 1180 },
    sec_t3vvh6: { name: "Account & Auth Security", x: 0, y: 3580, width: 4320, height: 1180 },
    sec_p81dfd: { name: "Device & Network Security", x: 0, y: 5560, width: 2920, height: 1180 },
    sec_qr69qm: { name: "Malware & Malicious Links", x: 0, y: 7540, width: 4320, height: 1180 },
    sec_w84ypb: { name: "Financial Threats", x: 0, y: 9520, width: 1520, height: 1180 },
    sec_g2tnk7: { name: "Emergency & Quick Actions", x: 0, y: 11500, width: 2920, height: 1180 },
    sec_xvrhpj: { name: "Platform-Specific Checklists", x: 0, y: 13480, width: 5720, height: 1180 },
    sec_l5hzqc: { name: "Resources & Reference", x: 0, y: 15460, width: 2920, height: 1180 }
  },
  layers: [
  { kind: "screen", id: "scr_mwq4uw" },
  { kind: "section", id: "sec_2pw8kc", children: [
    { kind: "screen", id: "scr_mc1iye" },
    { kind: "screen", id: "scr_4lnkiu" },
    { kind: "screen", id: "scr_fqpzuo" }]
  },
  { kind: "section", id: "sec_t3vvh6", children: [
    { kind: "screen", id: "scr_gwmhrj" },
    { kind: "screen", id: "scr_3s23hx" },
    { kind: "screen", id: "scr_7ngmsx" }]
  },
  { kind: "section", id: "sec_p81dfd", children: [
    { kind: "screen", id: "scr_zte843" },
    { kind: "screen", id: "scr_awru2b" }]
  },
  { kind: "section", id: "sec_qr69qm", children: [
    { kind: "screen", id: "scr_pd320t" },
    { kind: "screen", id: "scr_lmyyyw" },
    { kind: "screen", id: "scr_zbzdaw" }]
  },
  { kind: "section", id: "sec_w84ypb", children: [
    { kind: "screen", id: "scr_0ho8vo" }]
  },
  { kind: "section", id: "sec_g2tnk7", children: [
    { kind: "screen", id: "scr_b2oyyc" },
    { kind: "screen", id: "scr_w7k40j" }]
  },
  { kind: "section", id: "sec_xvrhpj", children: [
    { kind: "screen", id: "scr_l2janl" },
    { kind: "screen", id: "scr_dd57id" },
    { kind: "screen", id: "scr_a65ycv" },
    { kind: "screen", id: "scr_3j8kzs" }]
  },
  { kind: "section", id: "sec_l5hzqc", children: [
    { kind: "screen", id: "scr_a581cc" },
    { kind: "screen", id: "scr_6j0hh1" }]
  }]

};