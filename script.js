// Constants for localStorage key and DOM elements
const STORAGE_KEY = 'crm_customers';

// DOM element references
const customerNameInput = document.getElementById('customer-name');
const customerEmailInput = document.getElementById('customer-email');
const saveCustomerButton = document.getElementById('save-customer');
const customerList = document.getElementById('customer-list');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');

/**
 * Validates customer name input
 * @param {string} name - Customer name to validate
 * @returns {boolean} - True if valid, false otherwise
 */
const validateName = (name) => {
  if (!name || name.trim().length === 0) {
    showError(nameError, 'Name is required');
    return false;
  }
  hideError(nameError);
  return true;
};

/**
 * Validates customer email input
 * @param {string} email - Customer email to validate
 * @returns {boolean} - True if valid, false otherwise
 */
const validateEmail = (email) => {
  if (!email || email.trim().length === 0) {
    showError(emailError, 'Email is required');
    return false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showError(emailError, 'Please enter a valid email address');
    return false;
  }

  hideError(emailError);
  return true;
};

/**
 * Shows error message for an input field
 * @param {HTMLElement} errorElement - Error message element
 * @param {string} message - Error message to display
 */
const showError = (errorElement, message) => {
  errorElement.textContent = message;
  errorElement.style.display = 'block';
};

/**
 * Hides error message for an input field
 * @param {HTMLElement} errorElement - Error message element
 */
const hideError = (errorElement) => {
  errorElement.textContent = '';
  errorElement.style.display = 'none';
};

/**
 * Retrieves all customers from localStorage
 * @returns {Array} - Array of customer objects
 */
const getCustomers = () => {
  try {
    const customersJSON = localStorage.getItem(STORAGE_KEY);
    return customersJSON ? JSON.parse(customersJSON) : [];
  } catch (error) {
    console.error('Error retrieving customers:', error);
    return [];
  }
};

/**
 * Saves customers array to localStorage
 * @param {Array} customers - Array of customer objects to save
 * @returns {boolean} - True if successful, false otherwise
 */
const saveCustomers = (customers) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customers));
    return true;
  } catch (error) {
    console.error('Error saving customers:', error);
    alert('Failed to save customer. Please try again.');
    return false;
  }
};

/**
 * Adds a new customer to the system
 * @param {string} name - Customer name
 * @param {string} email - Customer email
 * @returns {boolean} - True if successful, false otherwise
 */
const addCustomer = (name, email) => {
  try {
    const customers = getCustomers();

    // Create new customer object with unique ID
    const newCustomer = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim()
    };

    customers.push(newCustomer);
    return saveCustomers(customers);
  } catch (error) {
    console.error('Error adding customer:', error);
    alert('Failed to add customer. Please try again.');
    return false;
  }
};

/**
 * Creates a DOM element for a customer list item
 * @param {Object} customer - Customer object with id, name, and email
 * @returns {HTMLElement} - List item element
 */
const createCustomerElement = (customer) => {
  const listItem = document.createElement('li');
  listItem.className = 'customer-item';

  const nameDiv = document.createElement('div');
  nameDiv.className = 'customer-name';
  nameDiv.textContent = customer.name;

  const emailDiv = document.createElement('div');
  emailDiv.className = 'customer-email';
  emailDiv.textContent = customer.email;

  listItem.appendChild(nameDiv);
  listItem.appendChild(emailDiv);

  return listItem;
};

/**
 * Renders the customer list in the DOM
 */
const renderCustomerList = () => {
  try {
    const customers = getCustomers();
    customerList.innerHTML = '';

    if (customers.length === 0) {
      const emptyMessage = document.createElement('div');
      emptyMessage.className = 'empty-message';
      emptyMessage.textContent = 'No customers saved yet';
      customerList.appendChild(emptyMessage);
      return;
    }

    customers.forEach(customer => {
      const customerElement = createCustomerElement(customer);
      customerList.appendChild(customerElement);
    });
  } catch (error) {
    console.error('Error rendering customer list:', error);
    customerList.innerHTML = '<div class="empty-message">Error loading customers</div>';
  }
};

/**
 * Handles the save customer button click event
 */
const handleSaveCustomer = () => {
  const name = customerNameInput.value;
  const email = customerEmailInput.value;

  // Validate inputs
  const isNameValid = validateName(name);
  const isEmailValid = validateEmail(email);

  if (!isNameValid || !isEmailValid) {
    return;
  }

  // Add customer and update UI
  if (addCustomer(name, email)) {
    customerNameInput.value = '';
    customerEmailInput.value = '';
    hideError(nameError);
    hideError(emailError);
    renderCustomerList();
  }
};

/**
 * Initializes the application
 */
const initializeApp = () => {
  // Set up event listener for save button
  saveCustomerButton.addEventListener('click', handleSaveCustomer);

  // Allow saving with Enter key
  customerEmailInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
      handleSaveCustomer();
    }
  });

  // Initial render of customer list
  renderCustomerList();
};

// Initialize the application
initializeApp();
