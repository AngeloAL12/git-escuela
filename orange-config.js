// Orange theme configuration
const orangeTheme = {
    primaryColor: '#FF8C00',
    secondaryColor: '#FFB347',
    backgroundColor: '#FFF8DC',
    textColor: '#8B4513'
};

function applyOrangeTheme() {
    document.body.style.backgroundColor = orangeTheme.backgroundColor;
    document.body.style.color = orangeTheme.textColor;
    console.log('Orange theme applied!');
}

// Export for use in other files
if (typeof module !== 'undefined') {
    module.exports = orangeTheme;
}