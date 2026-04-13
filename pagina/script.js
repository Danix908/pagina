// Menú de usuario - Toggle dropdown
document.addEventListener('DOMContentLoaded', function() {
    const btnUserMenu = document.querySelector('.btn-user-menu');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    const userMenuContainer = document.querySelector('.user-menu-container');

    // Abrir/cerrar el menu al hacer clic en el botón
    btnUserMenu.addEventListener('click', function(e) {
        e.stopPropagation();
        dropdownMenu.classList.toggle('active');
        btnUserMenu.classList.toggle('active');
    });

    // Cerrar el menu al hacer clic en un item del dropdown
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            // Aquí puedes agregar la lógica para cada opción
            console.log('Opción seleccionada:', this.textContent);
            
            // Cerrar el menu
            dropdownMenu.classList.remove('active');
            btnUserMenu.classList.remove('active');
        });
    });

    // Cerrar el menu al hacer clic fuera de él
    document.addEventListener('click', function(e) {
        if (!userMenuContainer.contains(e.target)) {
            dropdownMenu.classList.remove('active');
            btnUserMenu.classList.remove('active');
        }
    });

    // Cerrar el menu cuando se presiona la tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            dropdownMenu.classList.remove('active');
            btnUserMenu.classList.remove('active');
        }
    });
});

// Funcionalidad del Calendario
document.addEventListener('DOMContentLoaded', function() {
    const prevMonthBtn = document.getElementById('prev-month');
    const nextMonthBtn = document.getElementById('next-month');
    const currentMonthDisplay = document.getElementById('current-month');
    const calendarGrid = document.querySelector('.calendar-grid');

    let currentDate = new Date(2026, 3, 14); // Abril 2026, día 14 (hoy)

    function updateCalendar() {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();

        // Actualizar el título del mes
        const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                           'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
        currentMonthDisplay.textContent = `${monthNames[month]} ${year}`;

        // Limpiar el calendario
        const dayElements = calendarGrid.querySelectorAll('.calendar-day:not(.calendar-day-header)');
        dayElements.forEach(day => day.remove());

        // Obtener el primer día del mes y el último día
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const today = new Date(2026, 3, 14); // Fecha actual del sistema

        // Calcular días del mes anterior para completar la primera semana
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());

        // Crear los elementos del día
        for (let i = 0; i < 42; i++) { // 6 semanas * 7 días
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';

            const dayDate = new Date(startDate);
            dayDate.setDate(startDate.getDate() + i);

            if (dayDate.getMonth() === month) {
                dayElement.textContent = dayDate.getDate();

                // Resaltar el día actual
                if (dayDate.toDateString() === today.toDateString()) {
                    dayElement.classList.add('today');
                }

                // Agregar evento de clic
                dayElement.addEventListener('click', function() {
                    // Remover selección anterior
                    document.querySelectorAll('.calendar-day.selected').forEach(el => {
                        el.classList.remove('selected');
                    });

                    // Agregar selección al día clicado
                    this.classList.add('selected');

                    // Aquí puedes agregar lógica para mostrar citas del día seleccionado
                    console.log('Día seleccionado:', dayDate.toLocaleDateString('es-ES'));
                });
            } else {
                dayElement.classList.add('empty');
            }

            calendarGrid.appendChild(dayElement);
        }
    }

    // Event listeners para navegación
    prevMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() - 1);
        updateCalendar();
    });

    nextMonthBtn.addEventListener('click', function() {
        currentDate.setMonth(currentDate.getMonth() + 1);
        updateCalendar();
    });

    // Inicializar calendario
    updateCalendar();
});

// Funcionalidad de Accesos Rápidos
document.addEventListener('DOMContentLoaded', function() {
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');

    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.classList[1]; // emergency, admit, critical, call

            switch(action) {
                case 'emergency':
                    // Lógica para emergencia
                    alert('Activando protocolo de emergencia...');
                    break;
                case 'admit':
                    // Redirigir a admisiones
                    window.location.href = 'admisiones.html';
                    break;
                case 'critical':
                    // Mostrar pacientes críticos
                    alert('Mostrando lista de pacientes críticos...');
                    break;
                case 'call':
                    // Llamar a doctor
                    alert('Abriendo lista de doctores disponibles...');
                    break;
            }
        });
    });
});

// Animación de entrada para los widgets del dashboard
document.addEventListener('DOMContentLoaded', function() {
    const widgets = document.querySelectorAll('.dashboard-widget');

    widgets.forEach((widget, index) => {
        widget.style.opacity = '0';
        widget.style.transform = 'translateY(20px)';

        setTimeout(() => {
            widget.style.transition = 'all 0.6s ease';
            widget.style.opacity = '1';
            widget.style.transform = 'translateY(0)';
        }, index * 100);
    });
});
