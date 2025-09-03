// 1. 获取页面上的元素
const amountInput = document.getElementById('amount');
const fromCurrencySelect = document.getElementById('fromCurrency');
const toCurrencySelect = document.getElementById('toCurrency');
const resultDiv = document.getElementById('result');
const swapButton = document.getElementById('swap-button');

// API URL (使用 ExchangeRate-API 的免费 v6 版本)
const API_BASE_URL = 'https://open.er-api.com/v6/latest/';

// 2. 定义核心转换函数
async function convertCurrency() {
    const amount = amountInput.value;
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;

    // 输入验证
    if (amount === '' || amount <= 0) {
        resultDiv.textContent = '请输入有效金额';
        return;
    }

    resultDiv.textContent = '正在获取汇率...';

    try {
        // 发起 API 请求
        const response = await fetch(`${API_BASE_URL}${fromCurrency}`);

        // 检查响应是否成功
        if (!response.ok) {
            throw new Error('网络响应错误');
        }

        const data = await response.json();

        // 检查 API 返回的数据是否成功
        if (data.result === 'error') {
            throw new Error(`API 错误: ${data['error-type']}`);
        }

        // 获取目标货币的汇率
        const rate = data.rates[toCurrency];
        if (!rate) {
            resultDiv.textContent = '无法获取目标货币汇率';
            return;
        }

        // 计算转换后的金额
        const convertedAmount = (amount * rate).toFixed(2);

        // 显示结果
        resultDiv.innerHTML = `
            ${amount} ${fromCurrency} = 
            <span style="font-size: 1.5em; font-weight: bold;">${convertedAmount}</span> 
            ${toCurrency}
        `;

    } catch (error) {
        console.error('获取汇率失败:', error);
        resultDiv.textContent = '无法获取汇率，请稍后再试。';
    }
}

// 3. 定义交换货币函数
function swapCurrencies() {
    const temp = fromCurrencySelect.value;
    fromCurrencySelect.value = toCurrencySelect.value;
    toCurrencySelect.value = temp;
    // 交换后立即重新计算
    convertCurrency();
}

// 4. 添加事件监听器
amountInput.addEventListener('input', convertCurrency);
fromCurrencySelect.addEventListener('change', convertCurrency);
toCurrencySelect.addEventListener('change', convertCurrency);
swapButton.addEventListener('click', swapCurrencies);

// 5. 页面加载时立即执行一次转换
document.addEventListener('DOMContentLoaded', convertCurrency);