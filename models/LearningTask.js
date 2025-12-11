const learningTasks = [
  {
    id: "task-1",
    title: "Secure Your Passwords",
    description: "Learn to create strong, unique passwords and use a password manager.",
    experienceReward: 50,
    difficulty: "easy",
    category: "Password Security",
    content: {
      docs: "https://www.google.com/search?q=how+to+create+strong+passwords",
      video: "https://www.youtube.com/watch?v=sKqXwK2zW_M",
      image: "/img/password-security.png", // Placeholder image
      game: "/games/password-challenge.html" // Placeholder game
    }
  },
  {
    id: "task-2",
    title: "Enable Two-Factor Authentication (2FA)",
    description: "Understand the importance of 2FA and how to enable it on your accounts.",
    experienceReward: 75,
    difficulty: "medium",
    category: "Account Security",
    content: {
      docs: "https://www.google.com/search?q=how+to+enable+two+factor+authentication",
      video: "https://www.youtube.com/watch?v=0h6N1F2Pq5I",
      image: "/img/2fa.png",
      game: "/games/2fa-quiz.html"
    }
  },
  {
    id: "task-3",
    title: "Identify Phishing Attempts",
    description: "Learn to recognize common phishing tactics and protect yourself from social engineering.",
    experienceReward: 100,
    difficulty: "medium",
    category: "Phishing Awareness",
    content: {
      docs: "https://www.google.com/search?q=how+to+identify+phishing",
      video: "https://www.youtube.com/watch?v=oE6y1Gf-mQ8",
      image: "/img/phishing.png",
      game: "/games/phishing-game.html"
    }
  },
  {
    id: "task-4",
    title: "Update Your Software",
    description: "Understand why keeping your operating system and applications updated is crucial for security.",
    experienceReward: 60,
    difficulty: "easy",
    category: "System Security",
    content: {
      docs: "https://www.google.com/search?q=why+software+updates+are+important",
      video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", // Example video, change later
      image: "/img/software-update.png",
      game: "/games/update-quiz.html"
    }
  },
  {
    id: "task-5",
    title: "Backup Your Data",
    description: "Discover best practices for backing up your important data to prevent loss.",
    experienceReward: 80,
    difficulty: "medium",
    category: "Data Protection",
    content: {
      docs: "https://www.google.com/search?q=how+to+backup+data",
      video: "https://www.youtube.com/watch?v=aG4e1m9_L1w",
      image: "/img/data-backup.png",
      game: "/games/backup-scenario.html"
    }
  },
  {
    id: "task-6",
    title: "Use a VPN",
    description: "Learn how a Virtual Private Network (VPN) protects your online privacy and security.",
    experienceReward: 120,
    difficulty: "hard",
    category: "Network Security",
    content: {
      docs: "https://www.google.com/search?q=what+is+a+vpn",
      video: "https://www.youtube.com/watch?v=VPN_video_link",
      image: "/img/vpn.png",
      game: "/games/vpn-use-case.html"
    }
  },
  {
    id: "task-7",
    title: "Secure Your Wi-Fi Network",
    description: "Steps to secure your home Wi-Fi network and prevent unauthorized access.",
    experienceReward: 90,
    difficulty: "medium",
    category: "Network Security",
    content: {
      docs: "https://www.google.com/search?q=how+to+secure+wifi",
      video: "https://www.youtube.com/watch?v=wifi_security_video_link",
      image: "/img/wifi-security.png",
      game: "/games/wifi-config-game.html"
    }
  },
];

class LearningTask {
  getAllTasks() {
    return learningTasks;
  }

  getTaskById(id) {
    return learningTasks.find(task => task.id === id);
  }
}

module.exports = new LearningTask();
