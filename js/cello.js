// Cello Leaderboard JavaScript with Mock Data

// Mock evaluation data
const mockData = {
    models: [
        {
            id: 1,
            name: "Qwen2.5-Coder",
            params: "32B",
            organization: "Alibaba",
            overall_score: 92.5,
            code_quality: 94,
            security: 91,
            performance: 89,
            tests_passed: 95,
            documentation: 90,
            trend: "up",
            rust_capable: true,
            languages: ["rust", "python", "javascript"],
            sample_code: `impl FastCache for RedisClone {
    fn get(&self, key: &str) -> Option<String> {
        self.data.get(key).cloned()
    }
    
    fn set(&mut self, key: String, value: String) -> Result<(), CacheError> {
        self.data.insert(key, value);
        Ok(())
    }
}`
        },
        {
            id: 2,
            name: "DeepSeek-Coder-V2",
            params: "236B MoE",
            organization: "DeepSeek",
            overall_score: 89.7,
            code_quality: 91,
            security: 88,
            performance: 92,
            tests_passed: 87,
            documentation: 86,
            trend: "stable",
            rust_capable: true,
            languages: ["rust", "python", "javascript", "go", "java"],
            sample_code: `pub struct RedisClone {
    data: HashMap<String, String>,
    expiry: HashMap<String, Instant>,
}

impl RedisClone {
    pub fn new() -> Self {
        RedisClone {
            data: HashMap::new(),
            expiry: HashMap::new(),
        }
    }
}`
        },
        {
            id: 3,
            name: "Codestral",
            params: "22B",
            organization: "Mistral",
            overall_score: 87.3,
            code_quality: 88,
            security: 89,
            performance: 85,
            tests_passed: 88,
            documentation: 84,
            trend: "up",
            rust_capable: true,
            languages: ["rust", "python", "javascript", "typescript"],
            sample_code: `use std::collections::HashMap;
use std::sync::{Arc, RwLock};

type Cache = Arc<RwLock<HashMap<String, String>>>;

pub fn create_cache() -> Cache {
    Arc::new(RwLock::new(HashMap::new()))
}`
        },
        {
            id: 4,
            name: "StarCoder2",
            params: "15B",
            organization: "BigCode",
            overall_score: 85.8,
            code_quality: 86,
            security: 84,
            performance: 88,
            tests_passed: 85,
            documentation: 82,
            trend: "down",
            rust_capable: true,
            languages: ["rust", "python", "javascript"],
            sample_code: `fn redis_get(cache: &HashMap<String, String>, key: &str) -> Option<String> {
    cache.get(key).map(|v| v.clone())
}

fn redis_set(cache: &mut HashMap<String, String>, key: String, value: String) {
    cache.insert(key, value);
}`
        },
        {
            id: 5,
            name: "Code Llama",
            params: "70B",
            organization: "Meta",
            overall_score: 84.2,
            code_quality: 85,
            security: 83,
            performance: 86,
            tests_passed: 84,
            documentation: 80,
            trend: "stable",
            rust_capable: true,
            languages: ["rust", "python", "javascript", "c++"],
            sample_code: `struct RedisImpl {
    store: HashMap<String, String>
}

impl RedisImpl {
    fn get(&self, k: &str) -> Option<&String> {
        self.store.get(k)
    }
}`
        }
    ],
    last_updated: new Date().toLocaleDateString(),
    total_evaluations: 127
};

let currentData = [...mockData.models];
let radarChart = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    populateLeaderboard();
    setupFilters();
    populateModelSelectors();
    updateLastUpdated();
});

// Populate the leaderboard table
function populateLeaderboard() {
    const tbody = document.getElementById('leaderboardBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    currentData.forEach((model, index) => {
        const row = createLeaderboardRow(model, index + 1);
        tbody.appendChild(row);
    });
}

// Create a leaderboard row
function createLeaderboardRow(model, rank) {
    const tr = document.createElement('tr');
    
    // Determine score classes
    const scoreClass = model.overall_score >= 90 ? 'score-high' : 
                      model.overall_score >= 85 ? 'score-medium' : 'score-low';
    
    const trendIcon = model.trend === 'up' ? '↑' : 
                     model.trend === 'down' ? '↓' : '→';
    const trendClass = `trend-${model.trend === 'stable' ? 'stable' : model.trend}`;
    
    tr.innerHTML = `
        <td><span class="rank-badge rank-${rank}">${rank}</span></td>
        <td>
            <div class="model-name">${model.name}</div>
            <div class="model-params">${model.params}</div>
        </td>
        <td>${model.organization}</td>
        <td><span class="score-badge ${scoreClass}">${model.overall_score}</span></td>
        <td>${model.code_quality}</td>
        <td>${model.security}</td>
        <td>${model.performance}</td>
        <td>${model.tests_passed}%</td>
        <td><span class="${trendClass}">${trendIcon}</span></td>
        <td><button class="btn-details" onclick="showDetails(${model.id})">Details</button></td>
    `;
    
    return tr;
}

// Setup filter functionality
function setupFilters() {
    const languageFilter = document.getElementById('languageFilter');
    const taskFilter = document.getElementById('taskFilter');
    const sortBy = document.getElementById('sortBy');
    
    [languageFilter, taskFilter, sortBy].forEach(filter => {
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });
}

// Apply filters and sorting
function applyFilters() {
    const language = document.getElementById('languageFilter').value;
    const task = document.getElementById('taskFilter').value;
    const sort = document.getElementById('sortBy').value;
    
    // Reset to original data
    currentData = [...mockData.models];
    
    // Apply language filter
    if (language !== 'all') {
        currentData = currentData.filter(model => 
            model.languages && model.languages.includes(language)
        );
    }
    
    // Apply sorting
    currentData.sort((a, b) => {
        switch(sort) {
            case 'quality':
                return b.code_quality - a.code_quality;
            case 'security':
                return b.security - a.security;
            case 'performance':
                return b.performance - a.performance;
            default:
                return b.overall_score - a.overall_score;
        }
    });
    
    populateLeaderboard();
}

// Populate model selectors for comparison
function populateModelSelectors() {
    const model1Select = document.getElementById('model1Select');
    const model2Select = document.getElementById('model2Select');
    
    if (!model1Select || !model2Select) return;
    
    mockData.models.forEach(model => {
        const option1 = new Option(`${model.name} (${model.params})`, model.id);
        const option2 = new Option(`${model.name} (${model.params})`, model.id);
        model1Select.add(option1);
        model2Select.add(option2);
    });
}

// Compare two models
function compareModels() {
    const model1Id = parseInt(document.getElementById('model1Select').value);
    const model2Id = parseInt(document.getElementById('model2Select').value);
    
    if (!model1Id || !model2Id || model1Id === model2Id) {
        alert('Please select two different models to compare');
        return;
    }
    
    const model1 = mockData.models.find(m => m.id === model1Id);
    const model2 = mockData.models.find(m => m.id === model2Id);
    
    displayComparison(model1, model2);
}

// Display model comparison
function displayComparison(model1, model2) {
    const resultsDiv = document.getElementById('comparisonResults');
    resultsDiv.style.display = 'block';
    
    // Update model details
    document.getElementById('model1Details').innerHTML = createModelDetails(model1);
    document.getElementById('model2Details').innerHTML = createModelDetails(model2);
    
    // Update code examples
    document.getElementById('model1CodeTitle').textContent = model1.name;
    document.getElementById('model2CodeTitle').textContent = model2.name;
    document.getElementById('model1Code').textContent = model1.sample_code;
    document.getElementById('model2Code').textContent = model2.sample_code;
    
    // Create radar chart
    createRadarChart(model1, model2);
    
    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}

// Create model details HTML
function createModelDetails(model) {
    return `
        <h3>${model.name}</h3>
        <p>${model.organization} • ${model.params}</p>
        <div class="metric">
            <span>Overall Score</span>
            <span>${model.overall_score}</span>
        </div>
        <div class="metric">
            <span>Code Quality</span>
            <span>${model.code_quality}</span>
        </div>
        <div class="metric">
            <span>Security</span>
            <span>${model.security}</span>
        </div>
        <div class="metric">
            <span>Performance</span>
            <span>${model.performance}</span>
        </div>
        <div class="metric">
            <span>Tests Passed</span>
            <span>${model.tests_passed}%</span>
        </div>
    `;
}

// Create radar chart for comparison
function createRadarChart(model1, model2) {
    const ctx = document.getElementById('radarChart');
    if (!ctx) return;
    
    // Destroy existing chart if any
    if (radarChart) {
        radarChart.destroy();
    }
    
    radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Code Quality', 'Security', 'Performance', 'Tests Passed', 'Documentation'],
            datasets: [{
                label: model1.name,
                data: [
                    model1.code_quality,
                    model1.security,
                    model1.performance,
                    model1.tests_passed,
                    model1.documentation
                ],
                borderColor: 'rgb(99, 102, 241)',
                backgroundColor: 'rgba(99, 102, 241, 0.2)',
                pointBackgroundColor: 'rgb(99, 102, 241)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgb(99, 102, 241)'
            }, {
                label: model2.name,
                data: [
                    model2.code_quality,
                    model2.security,
                    model2.performance,
                    model2.tests_passed,
                    model2.documentation
                ],
                borderColor: 'rgb(139, 92, 246)',
                backgroundColor: 'rgba(139, 92, 246, 0.2)',
                pointBackgroundColor: 'rgb(139, 92, 246)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgb(139, 92, 246)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        color: 'white'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    pointLabels: {
                        color: 'white'
                    }
                }
            },
            plugins: {
                legend: {
                    labels: {
                        color: 'white'
                    }
                }
            }
        }
    });
}

// Show model details (placeholder function)
function showDetails(modelId) {
    const model = mockData.models.find(m => m.id === modelId);
    alert(`${model.name} Details:\n\nOrganization: ${model.organization}\nParameters: ${model.params}\nOverall Score: ${model.overall_score}\n\nSupported Languages: ${model.languages.join(', ')}`);
}

// Update last updated timestamp
function updateLastUpdated() {
    const lastUpdatedSpan = document.getElementById('lastUpdated');
    const totalEvalsSpan = document.getElementById('totalEvals');
    
    if (lastUpdatedSpan) {
        lastUpdatedSpan.textContent = mockData.last_updated;
    }
    
    if (totalEvalsSpan) {
        totalEvalsSpan.textContent = mockData.total_evaluations;
    }
}