import type { Content } from './types'

/** English. Translated from ja.ts (same facts only). Readings of names to be confirmed with the inn */
export const en: Content = {
  meta: {
    title: 'Hakuba Pension Karunaju | A brick pension in Hakuba Echoland (sample site)',
    description:
      'A sample website for Hakuba Pension Karunaju in Hokujo, Hakuba, Nagano. A relaxed brick pension in Echoland with a restaurant and bar, known for its maisonette rooms with lofts.',
  },
  demo: {
    notice: 'This website is a sample created for a proposal.',
  },
  innName: 'Pension Karunaju',
  area: 'HAKUBA · ECHOLAND',
  nav: {
    home: 'Home',
    cuisine: 'Dining',
    rooms: 'Rooms',
    plans: 'Plans',
    facilities: 'Facilities',
    onsen: 'Hot Springs',
    sightseeing: 'Things to Do',
    guide: 'Before You Book',
    access: 'Access',
    faq: 'FAQ',
    story: 'Our Story',
    news: 'Journal',
  },
  pages: {
    cuisine: { title: 'Dining', lead: 'Meals are served in our restaurant, with freshly baked bread in the morning.' },
    rooms: { title: 'Rooms', lead: 'Maisonette rooms with lofts, and twin, triple and quadruple rooms. Nine rooms in all.' },
    plans: { title: 'Stay plans', lead: '' },
    facilities: { title: 'Facilities', lead: 'Restaurant, bar and a shared space to relax.' },
    onsen: { title: 'Baths', lead: '' },
    sightseeing: { title: 'Things to do', lead: 'About 2 minutes by car to Hakuba Happo-one, from the heart of Echoland.' },
    guide: { title: 'Before you book', lead: 'A few things we would like you to know before booking.' },
    access: { title: 'Access', lead: 'About 2 minutes by car to Hakuba Happo-one and 6 minutes to Hakuba Goryu.' },
    faq: { title: 'FAQ', lead: 'Frequently asked questions. Please feel free to call us with anything else.' },
    story: { title: 'Our story', lead: 'The story of a brick pension in Hakuba Echoland.' },
    news: { title: 'News', lead: 'News and seasonal notes from the pension.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
    roomCta: 'Check availability for this room',
    call: 'Call',
  },
  home: {
    title: ['A brick pension in Hakuba,', 'a place to unwind.'],
    message: {
      heading: 'A brick pension\nin the heart of Hakuba Echoland',
      body: [
        'Karunaju is a nine-room pension in Hakuba Echoland, about 2 minutes by car from Hakuba Happo-one, with a ski shuttle stop nearby.',
        'The building has a two-storey atrium, and our maisonette rooms with lofts are popular.',
        'Meals are served in our restaurant, with freshly baked bread in the morning. There is also a bar and lounge.',
        'Take it easy in a relaxed, comfortable pension and enjoy your days in Hakuba.',
      ],
      signature: 'Hakuba Pension Karunaju',
    },
    cards: {
      story: 'The story of a brick pension in Echoland.',
      cuisine: 'Meals in our restaurant; fresh bread in the morning.',
      rooms: 'Popular maisonette rooms with lofts.',
      facilities: 'A restaurant, a bar and a shared space.',
      sightseeing: 'About 2 minutes by car to Hakuba Happo-one.',
      guide: 'Check-in time and other notes. Please read before booking.',
      access: 'About 2 minutes by car to Hakuba Happo-one.',
    },
    location: {
      heading: 'Hakuba Echoland',
      rows: [
        { label: 'To Hakuba Happo-one (by car)', value: 'About 2 min' },
        { label: 'To Hakuba Goryu (by car)', value: 'About 6 min' },
        { label: 'To Tsugaike Kogen', value: 'About 9 km' },
      ],
    },
  },
  story: {
    chapters: [
      {
        title: 'A brick pension in the heart of Echoland',
        body: ['Karunaju is a brick pension in Hakuba Echoland. A ski shuttle stop and a day-use hot spring are close by.'],
      },
      {
        title: 'Maisonette rooms under an atrium',
        body: ['The building has a two-storey atrium, and our maisonette rooms with lofts are popular. The rooms are bright, with large windows and the warmth of wood.'],
      },
      {
        title: 'A pension with a restaurant and bar',
        body: ['Meals are served in our restaurant, with freshly baked bread in the morning. In the evening, relax in the bar and lounge.'],
      },
      {
        title: 'Straight out to the Hakuba slopes',
        body: ['Hakuba Happo-one is about 2 minutes by car, Hakuba Goryu about 6 minutes. In summer, ride the Happo-one gondola up to view the Northern Alps.'],
      },
    ],
  },
  rooms: {
    labels: { size: 'Size', beds: 'Beds', capacity: 'Guests', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'twin',
        name: 'Twin room',
        text: 'A Western-style room with two beds and a private bathroom.',
        size: '',
        beds: '2 beds',
        capacity: '1–2',
        view: '',
        facilities: ['Private bathroom', 'Air conditioning', 'TV', 'Free Wi-Fi'],
      },
      {
        type: 'family',
        name: 'Maisonette, triple and quadruple rooms',
        text: 'Maisonette rooms with lofts, and rooms for three or four. Bathrooms are shared.',
        size: '',
        beds: '3–4 beds',
        capacity: '1–4',
        view: '',
        facilities: ['Air conditioning', 'TV', 'Free Wi-Fi'],
      },
    ],
    amenities: {
      heading: 'About the rooms',
      items: ['The whole building is non-smoking', 'Please ask us about other amenities'],
    },
  },
  cuisine: {
    promises: [
      'Meals are served in our restaurant',
      'Freshly baked bread in the morning',
      'Relax in the bar and lounge at night',
      'Please tell us about food allergies before booking',
    ],
    meals: [
      {
        name: 'Dinner',
        style: 'In the restaurant',
        time: '',
        text: 'Served in our restaurant. Rice refills are free.',
      },
      {
        name: 'Breakfast',
        style: 'In the restaurant',
        time: '',
        text: 'With freshly baked bread.',
      },
    ],
    menu: {
      heading: 'About our food',
      note: 'Menus change with the season and plan.',
      items: ['Breakfast with freshly baked bread', 'Dinner in the restaurant'],
    },
    allergy: {
      heading: 'Allergies',
      text: 'Please contact us about food allergies before booking.',
    },
  },
  facilities: {
    items: [
      { name: 'Restaurant', hours: '', text: 'Dinner and breakfast are served in our restaurant.' },
      { name: 'Bar and lounge', hours: '', text: 'Relax in the bar and lounge in the evening.' },
      { name: 'Shared space', hours: '', text: 'Take your time here with a drink.' },
      { name: 'Parking', hours: '', text: 'Free parking is available.' },
    ],
  },
  plans: {
    note: 'Prices are per adult per night, including tax, and vary by date and number of guests.',
    perPerson: 'Per adult',
    empty: 'There are no plans available at the moment.',
    book: 'Book this plan',
  },
  access: {
    address: '3020-626 Hokujo (Echoland), Hakuba-mura, Kitaazumi-gun, Nagano 399-9301',
    map: 'Map',
    mapQuery: '長野県北安曇郡白馬村北城3020-626',
    routes: [
      { label: 'By car', value: 'About 60 minutes from Azumino IC. About 2 minutes by car to Hakuba Happo-one.' },
      { label: 'By train', value: 'The nearest station is JR Hakuba Station on the Oito Line.' },
    ],
    parking: { heading: 'Parking', text: 'Free parking. *Winter tires are required in winter.' },
    shuttle: {
      heading: 'Arrival',
      text: 'Check-in is from 15:00. Late check-in outside our hours is not possible.',
    },
  },
  sightseeing: {
    spots: [
      { name: 'Hakuba Happo-one', distance: 'About 2 min by car', text: 'Hakuba’s best-known large ski resort. In summer, ride the gondola up to view the Northern Alps.' },
      { name: 'Hakuba Goryu', distance: 'About 6 min by car', text: 'Another ski resort within easy reach in winter.' },
      { name: 'Tsugaike Kogen', distance: 'About 9 km', text: 'Wide, gentle slopes that suit beginners and families.' },
    ],
    course: {
      heading: 'Around Echoland',
      lead: 'Things to enjoy near the pension.',
      steps: [
        { time: 'Morning', title: 'Shuttle to the slopes', text: 'A ski shuttle stop is nearby.' },
        { time: 'Evening', title: 'Day-use hot spring', text: 'Warm up at a nearby hot spring after skiing.' },
        { time: 'Night', title: 'Restaurant and bar', text: 'After dinner, relax in the bar and lounge.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: 'From 15:00 (no late check-in)' },
        { label: 'Check-out', value: 'By 10:00' },
        { label: 'Smoking', value: 'The whole building is non-smoking' },
        { label: 'Parking', value: 'Free' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [],
      note: 'Please contact us for the cancellation policy.',
    },
    before: [
      { title: 'No late check-in', text: 'Check-in is from 15:00. Please call us if you will be late.' },
      { title: 'Winter tires in winter', text: 'If you come by car in winter, please use winter tires.' },
      { title: 'Non-smoking', text: 'Smoking is not allowed anywhere in the building.' },
    ],
  },
  faq: {
    groups: [
      {
        heading: 'Rooms and meals',
        items: [
          { q: 'Can a family of four share a room?', a: 'Yes. We have rooms for four.' },
          { q: 'Do rooms have a bathroom?', a: 'Twin rooms have a private bathroom. Other rooms share bathrooms.' },
        ],
      },
      {
        heading: 'Access',
        items: [
          { q: 'How close are the slopes?', a: 'About 2 minutes by car to Hakuba Happo-one, with a shuttle stop nearby.' },
        ],
      },
    ],
  },
  reserve: {
    heading: 'Reservations and inquiries',
    lead: 'You can also book or ask questions by phone.',
    phoneLabel: 'Phone',
    phone: '+81-261-72-4524',
    hours: '',
    online: 'Check availability online',
    onlineNote: 'This is a sample site; bookings made here do not reach the pension.',
  },
  variants: {
    a: {
      hero: ['Under the Hakuba peaks,', 'a brick pension.'],
      concept: 'A brick pension in Hakuba Echoland with a restaurant and bar. Take it easy.',
      points: [
        { title: 'About 2 minutes to Happo-one', body: 'In the heart of Echoland, near the shuttle stop.' },
        { title: 'Maisonettes with lofts', body: 'Bright rooms with large windows under a two-storey atrium.' },
        { title: 'Restaurant and bar', body: 'Fresh bread in the morning, the bar and lounge at night.' },
      ],
      roomsCatch: 'Spread out in a room with a loft.',
      roomsLead: 'Maisonettes with lofts, and twin, triple and quadruple rooms. Nine rooms in all.',
      info: [
        { label: 'Rooms', value: '9 (Western-style)' },
        { label: 'Meals', value: 'In our restaurant' },
        { label: 'Check-in / out', value: '15:00 / 10:00' },
        { label: 'Smoking', value: 'Non-smoking' },
        { label: 'Parking', value: 'Free' },
      ],
    },
    b: {
      hero: 'Unwind in a brick pension',
      intro:
        'In the heart of Hakuba Echoland stands a brick pension with a restaurant and bar. The building has a two-storey atrium, and our maisonette rooms with lofts are popular. In the morning, freshly baked bread.',
      closing: 'Enjoy your days in Hakuba at a relaxed, comfortable pension.',
      roomText: 'Nine rooms. Twin rooms have a private bathroom; there are also maisonette rooms with lofts and rooms for three or four.',
      closingTitle: 'A brick pension in Hakuba Echoland',
      closingBody: [
        'In the heart of Hakuba Echoland stands a brick pension with a restaurant and bar.',
        'The building has a two-storey atrium, and our maisonette rooms with lofts are popular.',
        'Meals are served in our restaurant, with freshly baked bread in the morning.',
        'Enjoy your days in Hakuba at a relaxed, comfortable pension.',
      ],
      articles: {
        plans: { title: 'A night at Karunaju in Hakuba', text: 'Our stay plans and rates. You can also check availability for your dates here.' },
        cuisine: { title: 'Restaurant and fresh bread', text: 'Meals are served in our restaurant, with freshly baked bread in the morning.' },
        sightseeing: { title: 'Two minutes to Happo-one', text: 'From the heart of Echoland, head straight out to Hakuba Happo-one or Hakuba Goryu.' },
      },
    },
    c: {
      cards: {
        cuisine: 'Freshly baked bread in the morning.',
        rooms: 'Maisonette rooms with lofts.',
        facilities: 'A restaurant and a bar.',
        sightseeing: 'About 2 minutes by car to Happo-one.',
        guide: 'About check-in times.',
        access: 'In the heart of Echoland.',
        story: 'The story of a brick pension.',
      },
    },
  },
  news: {
    heading: 'News',
    lead: 'News and seasonal notes from the inn.',
    more: 'All news',
    empty: 'No news yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the news.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site for a proposal. You can try booking, but it is not sent to the inn and no stay is confirmed.',
    steps: ['Dates & plan', 'Your details', 'Confirm'],
    plan: 'Plan',
    guests: 'Guests',
    guestsUnit: '{n}',
    calendarHelp: 'Choose your check-in date',
    pickCheckOut: 'Choose your check-out date',
    legend: { available: 'Available', few: 'Few left', full: 'Full', closed: 'Closed' },
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    nights: '{n} night(s)',
    maxNights: 'You can book up to {n} nights at a time.',
    notSelected: 'Not selected',
    total: 'Total (tax included)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    toGuestInfo: 'Enter your details',
    back: 'Back',
    toConfirm: 'Review',
    submit: 'Book now',
    submitting: 'Sending…',
    required: 'Required',
    form: {
      name: 'Name',
      namePlaceholder: 'e.g. Jane Smith',
      email: 'Email',
      phone: 'Phone',
      arrival: 'Estimated arrival time',
      arrivalUndecided: 'Not sure yet',
      message: 'Requests (optional)',
      messagePlaceholder: 'e.g. Two children (one elementary school, one preschool).',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email is sent and the inn is not notified.',
      backHome: 'Back to home',
    },
    unavailable: 'Some of the selected nights are full or closed. Please choose other dates.',
    errors: {
      loadFailed: 'Could not load availability. Please try again later.',
      full: 'Sorry, the selected dates have just become full. Please choose other dates.',
      invalid: 'Please check your entries.',
      generic: 'Could not send. Please try again later.',
    },
  },
}
