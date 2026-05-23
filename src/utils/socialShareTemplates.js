const shareTemplates = {
  instagram: (session) => {
    const date = new Date(session.date).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    });
    return `Come play volleyball with us! 🏐\n\n${date} at ${session.time.start}\nUVic McKinnon Gym\n\nNo experience needed! We have players at all levels. Everyone plays fair teams. 🎉\n\n#UVicVolleyball #DropIn #Volleyball #UVic`;
  },

  twitter: (session) => {
    const date = new Date(session.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
    return `Volleyball session ${date}! 🏐\n7-9pm at UVic McKinnon Gym\nNo experience needed - everyone welcome!\nLet's play! 🎉`;
  },

  facebook: (session) => {
    const date = new Date(session.date).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    return `🏐 UVic Volleyball Drop-In Session\n\n📅 ${date}\n🕖 7:00 PM - 9:00 PM\n📍 UVic McKinnon Gym\n\nWe're organizing a fun volleyball session! Whether you're a complete beginner or have some experience, come join us.\n\n✨ What to expect:\n• Fair and balanced teams\n• Players of all skill levels\n• Fun competitive atmosphere\n• Great way to stay active\n\nNo experience necessary - just bring water and ready-to-play attitude!\n\nWho's in? 🎉`;
  },

  sms: (session) => {
    const date = new Date(session.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
    return `Volleyball at UVic McKinnon Gym ${date} 7-9pm! Join us! No experience needed. 🏐`;
  },

  email: (session) => {
    const date = new Date(session.date).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
    return {
      subject: `You're invited: UVic Volleyball on ${date}`,
      body: `Hi!\n\nWe're organizing a volleyball session and would love for you to join!\n\n📅 ${date}\n🕖 7:00 PM - 9:00 PM\n📍 UVic McKinnon Gym\n\nAbout the session:\nWe organize fair teams so everyone gets a great experience. Whether you're new to volleyball or have some skills, there's a place for you. It's a fun way to get active and meet new people.\n\nNo experience needed - just bring water and a willingness to have fun!\n\nHope to see you there!\n\n🏐`,
    };
  },
};

export { shareTemplates };
