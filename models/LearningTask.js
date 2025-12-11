const learningTasks = [
  {
    id: "task-1",
    title: "Secure Your Passwords",
    description: "Learn to create strong, unique passwords and use a password manager.",
    experienceReward: 50,
    difficulty: "easy",
    category: "Password Security",
  },
  {
    id: "task-2",
    title: "Enable Two-Factor Authentication (2FA)",
    description: "Understand the importance of 2FA and how to enable it on your accounts.",
    experienceReward: 75,
    difficulty: "medium",
    category: "Account Security",
  },
  {
    id: "task-3",
    title: "Identify Phishing Attempts",
    description: "Learn to recognize common phishing tactics and protect yourself from social engineering.",
    experienceReward: 100,
    difficulty: "medium",
    category: "Phishing Awareness",
  },
  {
    id: "task-4",
    title: "Update Your Software",
    description: "Understand why keeping your operating system and applications updated is crucial for security.",
    experienceReward: 60,
    difficulty: "easy",
    category: "System Security",
  },
  {
    id: "task-5",
    title: "Backup Your Data",
    description: "Discover best practices for backing up your important data to prevent loss.",
    experienceReward: 80,
    difficulty: "medium",
    category: "Data Protection",
  },
  {
    id: "task-6",
    title: "Use a VPN",
    description: "Learn how a Virtual Private Network (VPN) protects your online privacy and security.",
    experienceReward: 120,
    difficulty: "hard",
    category: "Network Security",
  },
  {
    id: "task-7",
    title: "Secure Your Wi-Fi Network",
    description: "Steps to secure your home Wi-Fi network and prevent unauthorized access.",
    experienceReward: 90,
    difficulty: "medium",
    category: "Network Security",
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
