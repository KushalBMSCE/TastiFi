import React, { useState } from 'react';
import { Search, Phone, Mail, MessageCircle, ChevronDown, ChevronUp, Send, Clock, MapPin } from 'lucide-react';

const SupportPage = () => {
  const [activeTab, setActiveTab] = useState('faq');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const faqData = [
    {
      id: 1,
      category: 'Orders',
      question: 'How can I track my order?',
      answer: 'You can track your order in real-time by going to your Account page and clicking on Order History. Each order will show its current status and estimated delivery time.'
    },
    {
      id: 2,
      category: 'Orders',
      question: 'Can I cancel my order?',
      answer: 'Yes, you can cancel your order within 5 minutes of placing it. After that, the restaurant starts preparing your food and cancellation may not be possible.'
    },
    {
      id: 3,
      category: 'Orders',
      question: 'What if my order is incorrect or missing items?',
      answer: 'If your order is incorrect or missing items, please contact us immediately through the chat support or call our customer service. We\'ll resolve the issue and provide a refund or replacement.'
    },
    {
      id: 4,
      category: 'Payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, debit cards, PayPal, Apple Pay, Google Pay, and cash on delivery in select areas.'
    },
    {
      id: 5,
      category: 'Payment',
      question: 'When will I be charged for my order?',
      answer: 'Your payment method will be charged immediately when you place your order. If you cancel within the allowed time frame, we\'ll process a full refund.'
    },
    {
      id: 6,
      category: 'Delivery',
      question: 'What are your delivery hours?',
      answer: 'Our delivery hours are from 7:00 AM to 11:00 PM, 7 days a week. Some restaurants may have different hours, which will be displayed on their profile.'
    },
    {
      id: 7,
      category: 'Delivery',
      question: 'Is there a delivery fee?',
      answer: 'Delivery fees vary by location and restaurant. The exact fee will be shown at checkout before you place your order. We often have free delivery promotions for orders over a certain amount.'
    },
    {
      id: 8,
      category: 'Account',
      question: 'How do I reset my password?',
      answer: 'Click on "Forgot Password" on the login page and enter your email address. We\'ll send you a link to reset your password.'
    },
    {
      id: 9,
      category: 'Account',
      question: 'How do I update my delivery address?',
      answer: 'You can update your delivery address in your Account settings under Profile information, or you can change it during checkout for a specific order.'
    }
  ];

  const contactOptions = [
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Call us for immediate assistance',
      contact: '1-800-TASTIFI',
      hours: '24/7 Support'
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us an email and we\'ll respond within 24 hours',
      contact: 'support@tastifi.com',
      hours: 'Response within 24 hours'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our support team in real-time',
      contact: 'Start Chat',
      hours: 'Available 7 AM - 11 PM'
    }
  ];

  const filteredFaqs = faqData.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const faqCategories = [...new Set(faqData.map(faq => faq.category))];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd send this to your backend
    alert('Thank you for contacting us! We\'ll get back to you within 24 hours.');
    setContactForm({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  const renderFAQ = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
        
        {/* Search FAQ */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search FAQs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>

        {/* FAQ Categories */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setSearchQuery('')}
            className={`px-4 py-2 rounded-full text-sm transition-colors ${
              searchQuery === '' ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All
          </button>
          {faqCategories.map(category => (
            <button
              key={category}
              onClick={() => setSearchQuery(category)}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                searchQuery === category ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFaqs.map(faq => (
            <div key={faq.id} className="border border-gray-200 rounded-lg">
              <button
                onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div>
                  <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full mr-3">
                    {faq.category}
                  </span>
                  <span className="font-medium text-gray-900">{faq.question}</span>
                </div>
                {expandedFaq === faq.id ? (
                  <ChevronUp className="text-gray-500" size={20} />
                ) : (
                  <ChevronDown className="text-gray-500" size={20} />
                )}
              </button>
              {expandedFaq === faq.id && (
                <div className="px-6 pb-4 text-gray-600">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredFaqs.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No FAQs found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="space-y-6">
      {/* Contact Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {contactOptions.map((option, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6 text-center">
            <option.icon className="w-12 h-12 text-orange-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{option.title}</h3>
            <p className="text-gray-600 text-sm mb-3">{option.description}</p>
            <p className="font-medium text-gray-900">{option.contact}</p>
            <p className="text-xs text-gray-500 mt-1">{option.hours}</p>
            <button className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
              {option.title === 'Live Chat' ? 'Start Chat' : 'Contact'}
            </button>
          </div>
        ))}
      </div>

      {/* Contact Form */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Send us a Message</h2>
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                required
                value={contactForm.name}
                onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              <input
                type="email"
                required
                value={contactForm.email}
                onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
            <select
              required
              value={contactForm.subject}
              onChange={(e) => setContactForm({...contactForm, subject: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value="">Select a subject</option>
              <option value="order-issue">Order Issue</option>
              <option value="payment-problem">Payment Problem</option>
              <option value="delivery-concern">Delivery Concern</option>
              <option value="account-help">Account Help</option>
              <option value="restaurant-feedback">Restaurant Feedback</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
            <textarea
              required
              rows={5}
              value={contactForm.message}
              onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Please describe your issue or question..."
            />
          </div>
          <button
            type="submit"
            className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors flex items-center space-x-2"
          >
            <Send size={20} />
            <span>Send Message</span>
          </button>
        </form>
      </div>
    </div>
  );

  const renderHelp = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">How can we help you?</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Order Status</h3>
            <p className="text-gray-600 text-sm">Track your current orders and view order history</p>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
              <MapPin className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Delivery Issues</h3>
            <p className="text-gray-600 text-sm">Report delivery problems or update your address</p>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
              <Phone className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Payment Help</h3>
            <p className="text-gray-600 text-sm">Issues with payments, refunds, or billing</p>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
              <MessageCircle className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Account Support</h3>
            <p className="text-gray-600 text-sm">Help with login, profile, or account settings</p>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
              <Mail className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Restaurant Issues</h3>
            <p className="text-gray-600 text-sm">Report problems with food quality or service</p>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
              <Search className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">General Questions</h3>
            <p className="text-gray-600 text-sm">Other questions about TastiFi services</p>
          </div>
        </div>
      </div>
      
      {/* Quick Tips */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Tips</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-sm font-bold">1</span>
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Order Issues</h4>
              <p className="text-gray-600 text-sm">For fastest resolution of order problems, use our live chat or call our 24/7 support line.</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-sm font-bold">2</span>
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Refunds</h4>
              <p className="text-gray-600 text-sm">Refunds are typically processed within 3-5 business days back to your original payment method.</p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-sm font-bold">3</span>
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Delivery Times</h4>
              <p className="text-gray-600 text-sm">Estimated delivery times may vary based on weather, restaurant preparation time, and driver availability.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
        {/* Background Illustrations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 opacity-10 transform rotate-12">
          <div className="text-6xl">🍕</div>
        </div>
        <div className="absolute top-40 right-20 opacity-10 transform -rotate-12">
          <div className="text-5xl">🍔</div>
        </div>
        <div className="absolute bottom-40 left-20 opacity-10 transform rotate-45">
          <div className="text-4xl">🥗</div>
        </div>
        <div className="absolute bottom-20 right-40 opacity-10 transform -rotate-30">
          <div className="text-5xl">🍝</div>
        </div>
        <div className="absolute top-60 left-1/2 opacity-10 transform rotate-90">
          <div className="text-4xl">🍗</div>
        </div>
        <div className="absolute top-80 right-10 opacity-10 transform -rotate-45">
          <div className="text-3xl">🧄</div>
        </div>
        <div className="absolute bottom-60 right-10 opacity-10 transform rotate-20">
          <div className="text-4xl">🥕</div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-jockey text-gray-800">Support Center</h1>
          <p className="text-gray-600 mt-2">We're here to help you with any questions or issues</p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('help')}
              className={`px-6 py-4 font-medium transition-colors ${
                activeTab === 'help' 
                  ? 'text-orange-500 border-b-2 border-orange-500' 
                  : 'text-gray-600 hover:text-orange-500'
              }`}
            >
              Help Center
            </button>
            <button
              onClick={() => setActiveTab('faq')}
              className={`px-6 py-4 font-medium transition-colors ${
                activeTab === 'faq' 
                  ? 'text-orange-500 border-b-2 border-orange-500' 
                  : 'text-gray-600 hover:text-orange-500'
              }`}
            >
              FAQ
            </button>
            <button
              onClick={() => setActiveTab('contact')}
              className={`px-6 py-4 font-medium transition-colors ${
                activeTab === 'contact' 
                  ? 'text-orange-500 border-b-2 border-orange-500' 
                  : 'text-gray-600 hover:text-orange-500'
              }`}
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'help' && renderHelp()}
        {activeTab === 'faq' && renderFAQ()}
        {activeTab === 'contact' && renderContact()}
      </div>
    </div>
  );
};

export default SupportPage;