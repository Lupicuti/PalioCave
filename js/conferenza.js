/* Conferenza 30° anniversario: lightbox + file .ics */
document.addEventListener('DOMContentLoaded', () => {
    const lb = document.getElementById('conf-lightbox');
    const openers = document.querySelectorAll('[data-open-poster]');
    let lastFocus = null;
    if (lb) {
        const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
        openers.forEach(b => b.addEventListener('click', () => {
            lastFocus = b; lb.classList.add('open'); document.body.style.overflow = 'hidden';
            lb.querySelector('.lightbox-close').focus();
        }));
        lb.addEventListener('click', close);
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) close(); });
    }

    const ics = document.getElementById('conf-ics');
    if (ics) {
        ics.addEventListener('click', () => {
            const lines = [
                'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Trattato di Pace di Cave 1557//Conferenza 2026//IT',
                'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
                'UID:conferenza-2026-12-14@pacedicave1557',
                'DTSTAMP:20261130T000000Z',
                'DTSTART:20261214T173000',
                'DTEND:20261214T193000',
                'SUMMARY:1ª Conferenza 30° Anniversario - La Pace di Cave',
                'DESCRIPTION:La Pace di Cave: Grandi speranze. Paolo IV\\, la guerra\\, la pace. Ingresso libero.',
                'LOCATION:Aula Consiliare\\, Comune di Cave (RM)',
                'END:VEVENT', 'END:VCALENDAR'
            ];
            const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'conferenza-pace-di-cave-2026.ics';
            document.body.appendChild(a); a.click(); a.remove();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        });
    }
});

