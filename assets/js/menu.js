/* ===== Menu structure — LabPanel ===== */
(function (global) {
  global.MENU_SECTIONS = [
    {
      title: 'Menu',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: 'dashboard.html' },
      ],
    },
    {
      title: 'Laboratório',
      items: [
        { label: 'Requisições', icon: 'forms', href: 'requisicoes.html' },
        { label: 'Pacientes', icon: 'users', href: 'pacientes.html' },
        { label: 'Exames', icon: 'chart', href: 'exames.html' },
        { label: 'Amostras', icon: 'package', href: 'amostras.html' },
        { label: 'Médicos', icon: 'shield', href: 'medicos.html' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: 'profile.html' },
        { label: 'Configurações', icon: 'settings', href: 'settings.html' },
      ],
    },
  ];
})(window);
