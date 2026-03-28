/**
 * Gerenciador de Tema Dark/Light Mode
 * Suporta persistência em localStorage e respeita preferências do sistema
 */

class ThemeManager {
    constructor() {
        // Chave para localStorage
        this.STORAGE_KEY = 'netflix-theme';
        // Classe para light mode
        this.LIGHT_MODE_CLASS = 'light-mode';
        // Inicializa o tema
        this.init();
    }

    /**
     * Inicializa o gerenciador de temas
     */
    init() {
        // Recupera tema salvo ou usa preferência do sistema
        const savedTheme = this.getSavedTheme();
        const prefersDark = this.prefersOsDarkMode();
        
        // Define tema inicial
        const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
        
        // Aplica tema
        this.setTheme(initialTheme, false);
        
        // Adiciona listener ao botão de toggle
        this.attachToggleListener();
        
        // Monitora mudanças de preferência do SO
        this.monitorOsPreference();
    }

    /**
     * Recupera o tema salvo no localStorage
     * @returns {string|null} 'dark', 'light' ou null
     */
    getSavedTheme() {
        try {
            return localStorage.getItem(this.STORAGE_KEY);
        } catch (error) {
            console.warn('Erro ao acessar localStorage:', error);
            return null;
        }
    }

    /**
     * Verifica se o SO prefere dark mode
     * @returns {boolean}
     */
    prefersOsDarkMode() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    /**
     * Detecta o tema atual
     * @returns {string} 'dark' ou 'light'
     */
    getCurrentTheme() {
        return document.documentElement.classList.contains(this.LIGHT_MODE_CLASS)
            ? 'light'
            : 'dark';
    }

    /**
     * Define o tema
     * @param {string} theme - 'dark' ou 'light'
     * @param {boolean} save - Se deve salvar no localStorage
     */
    setTheme(theme, save = true) {
        const html = document.documentElement;
        
        if (theme === 'light') {
            // Adiciona classe de light mode
            html.classList.add(this.LIGHT_MODE_CLASS);
            // Atualiza ícone
            this.updateIcon('☀️');
            // Atualiza meta theme-color
            this.updateThemeColor('#f5f5f5');
        } else {
            // Remove classe de light mode (volta ao dark)
            html.classList.remove(this.LIGHT_MODE_CLASS);
            // Atualiza ícone
            this.updateIcon('🌙');
            // Atualiza meta theme-color
            this.updateThemeColor('#000000');
        }
        
        // Salva no localStorage se solicitado
        if (save) {
            this.saveTheme(theme);
        }
    }

    /**
     * Alterna entre os temas
     */
    toggleTheme() {
        const currentTheme = this.getCurrentTheme();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme, true);
    }

    /**
     * Salva o tema no localStorage
     * @param {string} theme - 'dark' ou 'light'
     */
    saveTheme(theme) {
        try {
            localStorage.setItem(this.STORAGE_KEY, theme);
        } catch (error) {
            console.warn('Erro ao salvar tema no localStorage:', error);
        }
    }

    /**
     * Atualiza o ícone do botão de toggle
     * @param {string} icon - Emoji do ícone
     */
    updateIcon(icon) {
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = icon;
            // Adiciona animação de rotação
            themeIcon.style.transform = 'rotate(180deg)';
            setTimeout(() => {
                themeIcon.style.transform = 'rotate(0deg)';
            }, 300);
        }
    }

    /**
     * Atualiza a meta tag theme-color
     * @param {string} color - Cor em formato hex
     */
    updateThemeColor(color) {
        let metaThemeColor = document.querySelector('meta[name="theme-color"]');
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', color);
        }
    }

    /**
     * Anexa o listener ao botão de toggle
     */
    attachToggleListener() {
        const toggleButton = document.getElementById('themeToggle');
        if (toggleButton) {
            toggleButton.addEventListener('click', () => this.toggleTheme());
            
            // Suporte para teclado (Enter e Space)
            toggleButton.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.toggleTheme();
                }
            });
        }
    }

    /**
     * Monitora mudanças de preferência de tema do SO
     */
    monitorOsPreference() {
        try {
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            
            // Listener para mudanças de preferência
            const handleChange = (e) => {
                // Só muda automaticamente se não houver tema salvo
                if (!this.getSavedTheme()) {
                    const newTheme = e.matches ? 'dark' : 'light';
                    this.setTheme(newTheme, false);
                }
            };
            
            // Suporte para navegadores novos e antigos
            if (mediaQuery.addEventListener) {
                mediaQuery.addEventListener('change', handleChange);
            } else if (mediaQuery.addListener) {
                mediaQuery.addListener(handleChange);
            }
        } catch (error) {
            console.warn('Erro ao monitorar preferência de tema do SO:', error);
        }
    }
}

/**
 * Inicia o gerenciador de tema quando o DOM estiver pronto
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        new ThemeManager();
    });
} else {
    // DOM já carregado
    new ThemeManager();
}
