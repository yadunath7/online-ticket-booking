export const trains = [
  {
    id: 'T101',
    name: 'Rajdhani Express',
    number: '12432',
    from: 'New Delhi',
    to: 'Mumbai Central',
    departure: '16:30',
    arrival: '08:15',
    duration: '15h 45m',
    classes: ['1A', '2A', '3A'],
    prices: { '1A': 4500, '2A': 3200, '3A': 2100 },
    availability: { '1A': 5, '2A': 12, '3A': 45 }
  },
  {
    id: 'T102',
    name: 'Vande Bharat Express',
    number: '22436',
    from: 'New Delhi',
    to: 'Varanasi',
    departure: '06:00',
    arrival: '14:00',
    duration: '8h 00m',
    classes: ['EC', 'CC'],
    prices: { 'EC': 2800, 'CC': 1500 },
    availability: { 'EC': 8, 'CC': 22 }
  },
  {
    id: 'T103',
    name: 'Shatabdi Express',
    number: '12002',
    from: 'New Delhi',
    to: 'Bhopal',
    departure: '06:15',
    arrival: '14:25',
    duration: '8h 10m',
    classes: ['EC', 'CC'],
    prices: { 'EC': 2100, 'CC': 1100 },
    availability: { 'EC': 0, 'CC': 15 }
  }
];

export const buses = [
  {
    id: 'B201',
    operator: 'Zingbus',
    type: 'Laxury AC Sleeper (2+1)',
    from: 'Delhi',
    to: 'Manali',
    departure: '21:00',
    arrival: '09:00',
    duration: '12h 00m',
    price: 1200,
    rating: 4.5,
    seatsAvailable: 15
  },
  {
    id: 'B202',
    operator: 'IntrCity SmartBus',
    type: 'Volvo Multi-Axle AC Semi-Sleeper',
    from: 'Bangalore',
    to: 'Chennai',
    departure: '23:30',
    arrival: '06:00',
    duration: '6h 30m',
    price: 850,
    rating: 4.8,
    seatsAvailable: 22
  },
  {
    id: 'B203',
    operator: 'KRS Travels',
    type: 'Non-AC Seater/Sleeper',
    from: 'Hyderabad',
    to: 'Bangalore',
    departure: '20:15',
    arrival: '05:45',
    duration: '9h 30m',
    price: 650,
    rating: 3.9,
    seatsAvailable: 5
  }
];

export const cities = [
  'New Delhi', 'Mumbai Central', 'Varanasi', 'Bhopal', 'Delhi', 'Manali', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata'
];

export const coupons = [
  { code: 'FIRST50', discount: 50, type: 'percent', max: 500 },
  { code: 'TRAVEL200', discount: 200, type: 'fixed' },
  { code: 'FESTIVE15', discount: 15, type: 'percent', max: 1000 }
];
