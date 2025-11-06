// Application Data
const appData = {
  "emergencyAlerts": [
    {
      "id": "alert001",
      "type": "weather",
      "severity": "warning",
      "title": "Severe Thunderstorm Warning",
      "description": "Severe thunderstorms with damaging winds up to 70 mph and hail up to quarter size expected",
      "location": "Downtown Metro Area",
      "issuedTime": "2025-08-28T14:30:00Z",
      "expiresTime": "2025-08-28T18:00:00Z",
      "actions": ["Seek sturdy shelter immediately", "Avoid windows", "Stay away from electrical equipment"],
      "coordinates": {"lat": 40.7128, "lng": -74.0060}
    },
    {
      "id": "alert002",
      "type": "flood",
      "severity": "watch",
      "title": "Flood Watch",
      "description": "Heavy rainfall may cause flooding in low-lying areas",
      "location": "Riverside District",
      "issuedTime": "2025-08-28T12:00:00Z",
      "expiresTime": "2025-08-29T06:00:00Z",
      "actions": ["Monitor local conditions", "Avoid driving through flooded roads", "Move to higher ground if necessary"],
      "coordinates": {"lat": 40.7580, "lng": -73.9855}
    },
    {
      "id": "alert003",
      "type": "fire",
      "severity": "emergency",
      "title": "Wildfire Evacuation Order",
      "description": "Immediate evacuation required for Hillside Community due to rapidly spreading wildfire",
      "location": "Hillside Community",
      "issuedTime": "2025-08-28T13:45:00Z",
      "expiresTime": "2025-08-28T23:59:00Z",
      "actions": ["Evacuate immediately", "Follow designated evacuation routes", "Do not return until all-clear given"],
      "coordinates": {"lat": 40.8176, "lng": -73.9782}
    }
  ],
  "shelters": [
    {
      "id": "shelter001",
      "name": "Central Community Center",
      "address": "123 Main Street, Downtown",
      "type": "General Population",
      "capacity": 500,
      "currentOccupancy": 120,
      "amenities": ["Pet-friendly", "Medical support", "Wi-Fi", "Meals provided", "Charging stations"],
      "phone": "(555) 123-4567",
      "status": "Open",
      "coordinates": {"lat": 40.7484, "lng": -73.9857},
      "accessibility": true,
      "languages": ["English", "Spanish"],
      "lastUpdated": "2025-08-28T15:00:00Z"
    },
    {
      "id": "shelter002", 
      "name": "Riverside Elementary School",
      "address": "456 River Road, Riverside",
      "type": "Family Shelter",
      "capacity": 300,
      "currentOccupancy": 75,
      "amenities": ["Family rooms", "Child care", "Medical station", "Meals provided"],
      "phone": "(555) 234-5678",
      "status": "Open",
      "coordinates": {"lat": 40.7614, "lng": -73.9776},
      "accessibility": true,
      "languages": ["English", "Spanish", "Mandarin"],
      "lastUpdated": "2025-08-28T14:45:00Z"
    },
    {
      "id": "shelter003",
      "name": "St. Mary's Church Hall", 
      "address": "789 Church Street, Midtown",
      "type": "General Population",
      "capacity": 200,
      "currentOccupancy": 45,
      "amenities": ["Religious services", "Quiet space", "Basic medical", "Meals provided"],
      "phone": "(555) 345-6789",
      "status": "Open",
      "coordinates": {"lat": 40.7505, "lng": -73.9934},
      "accessibility": false,
      "languages": ["English", "Spanish"],
      "lastUpdated": "2025-08-28T15:15:00Z"
    }
  ],
  "emergencyServices": [
    {
      "id": "service001",
      "name": "City General Hospital",
      "type": "hospital",
      "address": "100 Hospital Drive, Downtown",
      "phone": "(555) 911-1111",
      "coordinates": {"lat": 40.7400, "lng": -73.9900},
      "services": ["Emergency Room", "Trauma Center", "ICU", "Surgery"]
    },
    {
      "id": "service002",
      "name": "Fire Station 12",
      "type": "fire_station",
      "address": "250 Fire Station Road, Midtown", 
      "phone": "(555) 911-2222",
      "coordinates": {"lat": 40.7550, "lng": -73.9800},
      "services": ["Fire Response", "Emergency Medical", "Rescue Operations"]
    },
    {
      "id": "service003",
      "name": "Police Precinct 15",
      "type": "police_station",
      "address": "300 Police Plaza, Downtown",
      "phone": "(555) 911-3333", 
      "coordinates": {"lat": 40.7450, "lng": -73.9950},
      "services": ["Emergency Response", "Investigation", "Traffic Control"]
    }
  ],
  "weatherData": {
    "current": {
      "temperature": 78,
      "humidity": 85,
      "windSpeed": 15,
      "windDirection": "SW",
      "conditions": "Thunderstorms",
      "visibility": 5,
      "pressure": 29.85,
      "lastUpdated": "2025-08-28T15:00:00Z"
    },
    "forecast": [
      {"day": "Today", "high": 82, "low": 68, "conditions": "Thunderstorms", "precipChance": 90},
      {"day": "Tomorrow", "high": 75, "low": 62, "conditions": "Partly Cloudy", "precipChance": 20},
      {"day": "Friday", "high": 79, "low": 65, "conditions": "Sunny", "precipChance": 0}
    ]
  },
  "emergencyKitCategories": [
    {
      "id": "water",
      "name": "Water & Food", 
      "items": [
        {"name": "Water (1 gallon per person per day)", "quantity": "3+ days supply", "essential": true, "checked": true},
        {"name": "Non-perishable food", "quantity": "3+ days supply", "essential": true, "checked": true},
        {"name": "Manual can opener", "quantity": "1", "essential": true, "checked": false},
        {"name": "Pet food and water", "quantity": "3+ days supply", "essential": false, "checked": true}
      ]
    },
    {
      "id": "medical",
      "name": "Medical Supplies",
      "items": [
        {"name": "First aid kit", "quantity": "1 comprehensive kit", "essential": true, "checked": true},
        {"name": "Prescription medications", "quantity": "7+ days supply", "essential": true, "checked": false},
        {"name": "Medical devices (glasses, hearing aids)", "quantity": "As needed", "essential": true, "checked": true},
        {"name": "Hand sanitizer", "quantity": "Multiple bottles", "essential": true, "checked": true}
      ]
    },
    {
      "id": "tools",
      "name": "Tools & Supplies",
      "items": [
        {"name": "Flashlight", "quantity": "1 per person", "essential": true, "checked": true},
        {"name": "Battery-powered or hand crank radio", "quantity": "1", "essential": true, "checked": false},
        {"name": "Extra batteries", "quantity": "Multiple sets", "essential": true, "checked": true},
        {"name": "Multi-tool or Swiss Army knife", "quantity": "1", "essential": false, "checked": false}
      ]
    }
  ],
  "preparednessGuides": [
    {
      "id": "guide001",
      "title": "Hurricane Preparedness",
      "type": "weather",
      "steps": [
        "Create evacuation plan",
        "Prepare emergency kit",
        "Secure your home",
        "Stay informed of conditions"
      ],
      "estimatedTime": "2-3 hours",
      "difficulty": "Moderate"
    },
    {
      "id": "guide002", 
      "title": "Earthquake Safety",
      "type": "geological",
      "steps": [
        "Identify safe spots in each room",
        "Secure heavy furniture", 
        "Practice Drop, Cover, Hold On",
        "Plan communication strategy"
      ],
      "estimatedTime": "1-2 hours",
      "difficulty": "Easy"
    }
  ],
  "userSettings": {
    "language": "en",
    "location": {"lat": 40.7128, "lng": -74.0060, "address": "New York, NY"},
    "alertPreferences": {
      "weather": true,
      "flood": true,
      "fire": true,
      "earthquake": true,
      "radius": 25
    },
    "familyMembers": [
      {"name": "John Doe", "age": 35, "phone": "(555) 123-4567", "email": "john@email.com"},
      {"name": "Jane Doe", "age": 32, "phone": "(555) 234-5678", "email": "jane@email.com"}
    ],
    "emergencyContacts": [
      {"name": "Emergency Services", "phone": "911", "type": "emergency"},
      {"name": "Non-Emergency Police", "phone": "(555) 311-0000", "type": "police"},
      {"name": "City Emergency Management", "phone": "(555) 411-1111", "type": "emergency"}
    ]
  }
};

// Translations
const translations = {
  en: {
    dashboard: "Dashboard",
    alerts: "Alerts", 
    map: "Map",
    planning: "Planning",
    kit: "Emergency Kit",
    shelters: "Shelters",
    education: "Education",
    profile: "Profile",
    emergency: "EMERGENCY",
    activeAlerts: "Active Alerts",
    currentWeather: "Current Weather",
    nearbyShelters: "Nearby Shelters",
    emergencyContacts: "Emergency Contacts",
    quickActions: "Quick Actions",
    viewAlerts: "View Alerts",
    emergencyPlan: "Emergency Plan",
    checkKit: "Check Kit",
    findResources: "Find Resources",
    sheltersAvailable: "shelters available"
  },
  es: {
    dashboard: "Tablero",
    alerts: "Alertas",
    map: "Mapa", 
    planning: "Planificación",
    kit: "Kit de Emergencia",
    shelters: "Refugios",
    education: "Educación",
    profile: "Perfil",
    emergency: "EMERGENCIA",
    activeAlerts: "Alertas Activas",
    currentWeather: "Clima Actual",
    nearbyShelters: "Refugios Cercanos",
    emergencyContacts: "Contactos de Emergencia",
    quickActions: "Acciones Rápidas",
    viewAlerts: "Ver Alertas",
    emergencyPlan: "Plan de Emergencia", 
    checkKit: "Revisar Kit",
    findResources: "Encontrar Recursos",
    sheltersAvailable: "refugios disponibles"
  }
};

// Application State
let currentLanguage = 'en';
let currentSection = 'dashboard';
let alertFilters = 'all';

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('Initializing Emergency Ready App...');
  initializeNavigation();
  initializeData();
  initializeInteractions();
  showMostSevereAlert();
  updateLastUpdated();
  
  // Show dashboard by default
  showSection('dashboard');
});

// Navigation Functions
function initializeNavigation() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  const emergencyBtn = document.getElementById('emergencyBtn');
  const languageSelect = document.getElementById('languageSelect');

  // Mobile menu toggle
  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', function() {
      mainNav.classList.toggle('open');
    });
  }

  // Navigation links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const section = this.getAttribute('data-section');
      console.log('Navigation clicked:', section);
      showSection(section);
    });
  });

  // Emergency button - should open modal, not navigate
  if (emergencyBtn) {
    emergencyBtn.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Emergency button clicked');
      showModal('emergencyModal');
    });
  }

  // Language selector
  if (languageSelect) {
    languageSelect.addEventListener('change', function() {
      currentLanguage = this.value;
      updateLanguage();
    });
  }
}

function showSection(sectionId) {
  console.log('Showing section:', sectionId);
  
  // Hide all sections
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });

  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active');
    console.log('Section activated:', sectionId);
  } else {
    console.error('Section not found:', sectionId);
  }

  // Update navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });

  const activeLink = document.querySelector(`[data-section="${sectionId}"]`);
  if (activeLink) {
    activeLink.classList.add('active');
  }

  // Close mobile menu
  const mainNav = document.getElementById('mainNav');
  if (mainNav) {
    mainNav.classList.remove('open');
  }
  
  currentSection = sectionId;
}

// Global navigation function for onclick attributes
window.showSection = showSection;

// Data Initialization Functions
function initializeData() {
  renderDashboard();
  renderAlerts();
  renderMap();
  renderShelters();
  renderEmergencyKit();
  renderFamilyContacts();
  renderEmergencyContacts();
  renderPreferences();
  renderEducationGuides();
}

function renderDashboard() {
  // Update alerts count
  const alertsCount = document.getElementById('alertsCount');
  const alertsSeverity = document.getElementById('alertsSeverity');
  
  const emergencyCount = appData.emergencyAlerts.filter(a => a.severity === 'emergency').length;
  const warningCount = appData.emergencyAlerts.filter(a => a.severity === 'warning').length;
  const totalCount = appData.emergencyAlerts.length;
  
  if (alertsCount) alertsCount.textContent = totalCount;
  
  if (alertsSeverity) {
    if (emergencyCount > 0) {
      alertsSeverity.textContent = `${emergencyCount} Emergency Alert${emergencyCount > 1 ? 's' : ''}`;
      alertsSeverity.style.color = 'var(--color-emergency-red)';
    } else if (warningCount > 0) {
      alertsSeverity.textContent = `${warningCount} Warning${warningCount > 1 ? 's' : ''}`;
      alertsSeverity.style.color = 'var(--color-warning-yellow)';
    } else {
      alertsSeverity.textContent = 'Active Watches';
      alertsSeverity.style.color = 'var(--color-info-blue)';
    }
  }

  // Update weather widget
  const weather = appData.weatherData.current;
  const temperatureEl = document.getElementById('temperature');
  const conditionsEl = document.getElementById('conditions');
  
  if (temperatureEl) temperatureEl.textContent = `${weather.temperature}°F`;
  if (conditionsEl) conditionsEl.textContent = weather.conditions;
  
  const weatherDetails = document.getElementById('weatherDetails');
  if (weatherDetails) {
    weatherDetails.innerHTML = `
      <div class="weather-detail">
        <span>Humidity</span>
        <span>${weather.humidity}%</span>
      </div>
      <div class="weather-detail">
        <span>Wind</span>
        <span>${weather.windSpeed} mph ${weather.windDirection}</span>
      </div>
      <div class="weather-detail">
        <span>Visibility</span>
        <span>${weather.visibility} mi</span>
      </div>
      <div class="weather-detail">
        <span>Pressure</span>
        <span>${weather.pressure} in</span>
      </div>
    `;
  }

  // Update shelter count
  const openShelters = appData.shelters.filter(s => s.status === 'Open');
  const shelterCountEl = document.getElementById('shelterCount');
  if (shelterCountEl) shelterCountEl.textContent = openShelters.length;
}

function renderAlerts() {
  const alertsList = document.getElementById('alertsList');
  if (!alertsList) return;

  let filteredAlerts = appData.emergencyAlerts;

  if (alertFilters !== 'all') {
    filteredAlerts = appData.emergencyAlerts.filter(alert => alert.severity === alertFilters);
  }

  alertsList.innerHTML = filteredAlerts.map(alert => {
    const issuedTime = new Date(alert.issuedTime).toLocaleString();
    const expiresTime = new Date(alert.expiresTime).toLocaleString();
    
    return `
      <div class="alert-card ${alert.severity}">
        <div class="alert-header">
          <h3 class="alert-title">${getAlertIcon(alert.type)} ${alert.title}</h3>
          <span class="alert-severity ${alert.severity}">${alert.severity.toUpperCase()}</span>
        </div>
        <p class="alert-description">${alert.description}</p>
        <div class="alert-meta">
          <span>📍 ${alert.location}</span>
          <span>⏰ Issued: ${issuedTime}</span>
        </div>
        <div class="alert-meta">
          <span>⏳ Expires: ${expiresTime}</span>
        </div>
        <div class="alert-actions">
          <h4>Recommended Actions:</h4>
          <ul>
            ${alert.actions.map(action => `<li>${action}</li>`).join('')}
          </ul>
        </div>
      </div>
    `;
  }).join('');

  // Setup alert filters
  setupAlertFilters();
}

function setupAlertFilters() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      alertFilters = this.getAttribute('data-filter');
      renderAlerts();
    });
  });
}

function renderMap() {
  const mapResources = document.getElementById('mapResources');
  if (!mapResources) return;

  const allResources = [
    ...appData.shelters.map(s => ({...s, type: 'shelter', icon: '🏠', distance: '0.5 mi'})),
    ...appData.emergencyServices.map(s => ({...s, icon: getServiceIcon(s.type), distance: '0.8 mi'}))
  ];

  mapResources.innerHTML = allResources.map(resource => `
    <div class="map-resource" onclick="showResourceDetails('${resource.id}')">
      <div class="resource-header">
        <span class="resource-icon">${resource.icon}</span>
        <span class="resource-name">${resource.name}</span>
      </div>
      <div class="resource-distance">${resource.distance}</div>
    </div>
  `).join('');

  // Map controls
  const locateBtn = document.getElementById('locateBtn');
  if (locateBtn) {
    locateBtn.addEventListener('click', function() {
      alert('📍 Location updated: New York, NY');
    });
  }
}

function renderShelters() {
  const sheltersList = document.getElementById('sheltersList');
  if (!sheltersList) return;
  
  sheltersList.innerHTML = appData.shelters.map(shelter => {
    const occupancyPercent = Math.round((shelter.currentOccupancy / shelter.capacity) * 100);
    const capacityClass = occupancyPercent >= 90 ? 'full' : occupancyPercent >= 70 ? 'high' : '';
    
    return `
      <div class="shelter-card">
        <div class="shelter-header">
          <h3 class="shelter-name">🏠 ${shelter.name}</h3>
          <p class="shelter-address">📍 ${shelter.address}</p>
        </div>
        <div class="shelter-status-bar">
          <span class="shelter-type">${shelter.type}</span>
          <span class="shelter-capacity">${shelter.currentOccupancy}/${shelter.capacity}</span>
        </div>
        <div class="capacity-bar">
          <div class="capacity-fill ${capacityClass}" style="width: ${occupancyPercent}%"></div>
        </div>
        <div class="shelter-amenities">
          <div class="amenities-list">
            ${shelter.amenities.map(amenity => `<span class="amenity-tag">${amenity}</span>`).join('')}
          </div>
        </div>
        <div class="shelter-contact">
          <a href="tel:${shelter.phone}" class="shelter-phone">📞 ${shelter.phone}</a>
          <span class="shelter-distance">📏 0.7 mi</span>
        </div>
      </div>
    `;
  }).join('');
}

function renderEmergencyKit() {
  const kitCategories = document.getElementById('kitCategories');
  if (!kitCategories) return;

  let totalItems = 0;
  let checkedItems = 0;

  kitCategories.innerHTML = appData.emergencyKitCategories.map(category => {
    const categoryChecked = category.items.filter(item => item.checked).length;
    const categoryTotal = category.items.length;
    totalItems += categoryTotal;
    checkedItems += categoryChecked;
    
    return `
      <div class="kit-category">
        <div class="category-header" onclick="toggleCategory('${category.id}')">
          <h3 class="category-title">${category.name}</h3>
          <span class="category-progress">${categoryChecked}/${categoryTotal} complete</span>
        </div>
        <div class="category-items" id="category-${category.id}">
          ${category.items.map((item, index) => `
            <div class="kit-item">
              <input type="checkbox" ${item.checked ? 'checked' : ''} 
                     onchange="updateKitItem('${category.id}', ${index}, this.checked)">
              <div class="item-content">
                <div class="item-name">${item.name} ${item.essential ? '⭐' : ''}</div>
                <div class="item-quantity">${item.quantity}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');

  // Update progress
  updateKitProgress(checkedItems, totalItems);

  // Kit action buttons
  const generateListBtn = document.getElementById('generateListBtn');
  const printKitBtn = document.getElementById('printKitBtn');
  
  if (generateListBtn) {
    generateListBtn.addEventListener('click', generateShoppingList);
  }

  if (printKitBtn) {
    printKitBtn.addEventListener('click', function() {
      window.print();
    });
  }
}

function updateKitProgress(checkedItems, totalItems) {
  const progressPercent = Math.round((checkedItems / totalItems) * 100);
  const kitProgressEl = document.getElementById('kitProgress');
  
  if (kitProgressEl) {
    kitProgressEl.textContent = `${progressPercent}%`;
  }
  
  // Update progress circle
  const progressCircle = document.querySelector('.progress-circle');
  if (progressCircle) {
    progressCircle.style.background = `conic-gradient(var(--color-success-green) 0% ${progressPercent}%, var(--color-secondary) ${progressPercent}% 100%)`;
  }
}

function renderFamilyContacts() {
  const familyContacts = document.getElementById('familyContacts');
  if (!familyContacts) return;
  
  familyContacts.innerHTML = appData.userSettings.familyMembers.map(member => `
    <div class="contact-card">
      <h4>👤 ${member.name}</h4>
      <div class="contact-info">
        <div>📧 ${member.email}</div>
        <div>📞 ${member.phone}</div>
        <div>🎂 Age: ${member.age}</div>
      </div>
    </div>
  `).join('');
}

function renderEmergencyContacts() {
  const emergencyContacts = document.getElementById('emergencyContacts');
  if (!emergencyContacts) return;
  
  emergencyContacts.innerHTML = appData.userSettings.emergencyContacts.map(contact => `
    <div class="contact-item">
      <span class="contact-name">${getContactIcon(contact.type)} ${contact.name}</span>
      <a href="tel:${contact.phone}" class="contact-phone">${contact.phone}</a>
    </div>
  `).join('');
}

function renderPreferences() {
  const preferencesForm = document.getElementById('preferencesForm');
  if (!preferencesForm) return;

  const prefs = appData.userSettings.alertPreferences;
  
  preferencesForm.innerHTML = `
    <div class="preference-group">
      <h4>Alert Types</h4>
      <div class="form-group">
        <label class="form-label">
          <input type="checkbox" ${prefs.weather ? 'checked' : ''}> Weather Alerts
        </label>
      </div>
      <div class="form-group">
        <label class="form-label">
          <input type="checkbox" ${prefs.flood ? 'checked' : ''}> Flood Alerts
        </label>
      </div>
      <div class="form-group">
        <label class="form-label">
          <input type="checkbox" ${prefs.fire ? 'checked' : ''}> Fire Alerts
        </label>
      </div>
      <div class="form-group">
        <label class="form-label">
          <input type="checkbox" ${prefs.earthquake ? 'checked' : ''}> Earthquake Alerts
        </label>
      </div>
    </div>
    <div class="preference-group">
      <h4>Location Settings</h4>
      <div class="form-group">
        <label class="form-label">Alert Radius</label>
        <select class="form-control">
          <option value="5" ${prefs.radius === 5 ? 'selected' : ''}>5 miles</option>
          <option value="10" ${prefs.radius === 10 ? 'selected' : ''}>10 miles</option>
          <option value="25" ${prefs.radius === 25 ? 'selected' : ''}>25 miles</option>
          <option value="50" ${prefs.radius === 50 ? 'selected' : ''}>50 miles</option>
        </select>
      </div>
    </div>
  `;
}

function renderEducationGuides() {
  const guidesList = document.getElementById('guidesList');
  if (!guidesList) return;
  
  guidesList.innerHTML = appData.preparednessGuides.map(guide => `
    <div class="guide-card card">
      <div class="card__body">
        <h3>${getGuideIcon(guide.type)} ${guide.title}</h3>
        <p>Estimated time: ${guide.estimatedTime}</p>
        <p>Difficulty: ${guide.difficulty}</p>
        <div class="guide-steps">
          <h4>Steps:</h4>
          <ul>
            ${guide.steps.map(step => `<li>${step}</li>`).join('')}
          </ul>
        </div>
        <button class="btn btn--primary btn--sm">Start Guide</button>
      </div>
    </div>
  `).join('');
}

// Interactive Functions
function initializeInteractions() {
  // Tab switching
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const tabGroup = this.closest('.planning-tabs, .profile-tabs');
      const contentContainer = this.closest('.planning-content, .profile-content');
      const targetTab = this.getAttribute('data-tab');
      
      // Update tab buttons
      tabGroup.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      // Update tab content
      contentContainer.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
      });
      
      const targetContent = document.getElementById(`${targetTab}-tab`);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });

  // Accessibility toggles
  const highContrastToggle = document.getElementById('highContrastToggle');
  if (highContrastToggle) {
    highContrastToggle.addEventListener('change', function() {
      document.documentElement.setAttribute('data-high-contrast', this.checked);
    });
  }

  const textSizeSelect = document.getElementById('textSizeSelect');
  if (textSizeSelect) {
    textSizeSelect.addEventListener('change', function() {
      document.documentElement.setAttribute('data-text-size', this.value);
    });
  }

  const reduceMotionToggle = document.getElementById('reduceMotionToggle');
  if (reduceMotionToggle) {
    reduceMotionToggle.addEventListener('change', function() {
      document.documentElement.setAttribute('data-reduce-motion', this.checked);
    });
  }

  // Close modal when clicking outside
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
      const modal = e.target.closest('.modal');
      if (modal) {
        closeModal(modal.id);
      }
    }
  });
}

// Utility Functions
function getAlertIcon(type) {
  const icons = {
    weather: '🌩️',
    flood: '🌊',
    fire: '🔥',
    earthquake: '🌍'
  };
  return icons[type] || '⚠️';
}

function getServiceIcon(type) {
  const icons = {
    hospital: '🏥',
    fire_station: '🚒',
    police_station: '🚔'
  };
  return icons[type] || '🏢';
}

function getContactIcon(type) {
  const icons = {
    emergency: '🚨',
    police: '🚔',
    fire: '🚒',
    medical: '🏥'
  };
  return icons[type] || '📞';
}

function getGuideIcon(type) {
  const icons = {
    weather: '🌪️',
    geological: '🌍',
    fire: '🔥',
    general: '📋'
  };
  return icons[type] || '📚';
}

function updateLastUpdated() {
  const now = new Date();
  const lastUpdatedEl = document.getElementById('lastUpdated');
  if (lastUpdatedEl) {
    lastUpdatedEl.textContent = now.toLocaleString();
  }
}

// Modal Functions
function showModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// Global functions for onclick attributes
window.showModal = showModal;
window.closeModal = closeModal;

// Emergency Functions
function callEmergency(number) {
  // In a real app, this would initiate a call
  alert(`Calling ${number}...`);
  closeModal('emergencyModal');
}

window.callEmergency = callEmergency;

function showMostSevereAlert() {
  const emergencyAlerts = appData.emergencyAlerts.filter(a => a.severity === 'emergency');
  
  if (emergencyAlerts.length > 0) {
    const alertBanner = document.getElementById('alertBanner');
    const alertBannerText = document.getElementById('alertBannerText');
    
    if (alertBanner && alertBannerText) {
      alertBannerText.textContent = `🚨 EMERGENCY: ${emergencyAlerts[0].title} - ${emergencyAlerts[0].location}`;
      alertBanner.style.display = 'block';
      
      const closeBtn = document.getElementById('alertBannerClose');
      if (closeBtn) {
        closeBtn.addEventListener('click', function() {
          alertBanner.style.display = 'none';
        });
      }
    }
  }
}

// Kit Functions
function toggleCategory(categoryId) {
  const categoryItems = document.getElementById(`category-${categoryId}`);
  if (categoryItems) {
    const isVisible = categoryItems.style.display !== 'none';
    categoryItems.style.display = isVisible ? 'none' : 'block';
  }
}

function updateKitItem(categoryId, itemIndex, checked) {
  const category = appData.emergencyKitCategories.find(c => c.id === categoryId);
  if (category && category.items[itemIndex]) {
    category.items[itemIndex].checked = checked;
    
    // Recalculate and update progress
    let totalItems = 0;
    let checkedItems = 0;
    
    appData.emergencyKitCategories.forEach(cat => {
      cat.items.forEach(item => {
        totalItems++;
        if (item.checked) checkedItems++;
      });
    });
    
    updateKitProgress(checkedItems, totalItems);
    
    // Update category progress text
    const categoryChecked = category.items.filter(item => item.checked).length;
    const categoryTotal = category.items.length;
    const categoryProgressEl = document.querySelector(`[onclick="toggleCategory('${categoryId}')"] .category-progress`);
    if (categoryProgressEl) {
      categoryProgressEl.textContent = `${categoryChecked}/${categoryTotal} complete`;
    }
  }
}

// Global functions for onclick attributes
window.toggleCategory = toggleCategory;
window.updateKitItem = updateKitItem;

function generateShoppingList() {
  const uncheckedItems = [];
  
  appData.emergencyKitCategories.forEach(category => {
    category.items.forEach(item => {
      if (!item.checked) {
        uncheckedItems.push(`${item.name} (${item.quantity})`);
      }
    });
  });
  
  if (uncheckedItems.length === 0) {
    alert('🎉 Congratulations! Your emergency kit is complete!');
  } else {
    alert(`📝 Shopping List:\n\n${uncheckedItems.join('\n')}`);
  }
}

// Resource Functions
function showResourceDetails(resourceId) {
  // Find resource in shelters or emergency services
  let resource = appData.shelters.find(s => s.id === resourceId);
  if (!resource) {
    resource = appData.emergencyServices.find(s => s.id === resourceId);
  }
  
  if (resource) {
    alert(`📍 ${resource.name}\n${resource.address}\n📞 ${resource.phone}`);
  }
}

window.showResourceDetails = showResourceDetails;

// Language Functions
function updateLanguage() {
  const t = translations[currentLanguage];
  
  // Update navigation
  document.querySelectorAll('.nav-link').forEach(link => {
    const section = link.getAttribute('data-section');
    if (t[section]) {
      const text = link.textContent.split(' ').slice(1).join(' '); // Remove emoji
      const emoji = link.textContent.split(' ')[0]; // Get emoji
      link.textContent = `${emoji} ${t[section]}`;
    }
  });
  
  // Update emergency button
  const emergencyBtn = document.getElementById('emergencyBtn');
  if (emergencyBtn) {
    emergencyBtn.textContent = `🆘 ${t.emergency}`;
  }
}

// Offline Mode Simulation
function simulateOfflineMode() {
  const offlineIndicator = document.getElementById('offlineIndicator');
  if (offlineIndicator) {
    offlineIndicator.style.display = 'block';
    
    // Hide after 5 seconds
    setTimeout(() => {
      offlineIndicator.style.display = 'none';
    }, 5000);
  }
}

// Auto-refresh data simulation
setInterval(() => {
  updateLastUpdated();
  // In a real app, this would fetch new data
}, 60000); // Update every minute

// Initialize offline simulation after 10 seconds
setTimeout(() => {
  simulateOfflineMode();
}, 10000);