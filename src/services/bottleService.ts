export interface Bottle {
  id: string;
  text: string;
  mood: string;
  location: string;
  createdAt: number;
  reactions: {
    heart: number;
    hug: number;
    light: number;
  };
}

const MOCK_BOTTLES: Bottle[] = [
  {
    id: '1',
    text: "Quit my job without a plan. The terror is outweighed by the feeling of the wind on my face for the first time in years.",
    mood: "Anxious",
    location: "LONDON, UK",
    createdAt: Date.now() - 86400000,
    reactions: { heart: 12, hug: 5, light: 3 }
  },
  {
    id: '2',
    text: "I saw a stranger smile at a dog today and for a moment, everything felt okay.",
    mood: "Hopeful",
    location: "TOKYO, JAPAN",
    createdAt: Date.now() - 3600000,
    reactions: { heart: 45, hug: 2, light: 10 }
  },
  {
    id: '3',
    text: "Sometimes I wonder if anyone else feels this specific kind of loneliness, like being the only person awake in the world.",
    mood: "Melancholy",
    location: "NEW YORK, USA",
    createdAt: Date.now() - 12000000,
    reactions: { heart: 8, hug: 20, light: 1 }
  },
];

// Simulation of a backend service
class BottleService {
  private bottles: Bottle[] = [...MOCK_BOTTLES];

  async castBottle(text: string, mood: string): Promise<Bottle> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newBottle: Bottle = {
      id: Math.random().toString(36).substring(7),
      text,
      mood,
      location: "SOMEWHERE IN THE DEEP", // Mock location
      createdAt: Date.now(),
      reactions: { heart: 0, hug: 0, light: 0 }
    };

    this.bottles.push(newBottle);
    return newBottle;
  }

  async pickUpBottle(): Promise<Bottle | null> {
    await new Promise(resolve => setTimeout(resolve, 800));
    if (this.bottles.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * this.bottles.length);
    return this.bottles[randomIndex];
  }

  async reactToBottle(id: string, reactionType: 'heart' | 'hug' | 'light'): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    const bottle = this.bottles.find(b => b.id === id);
    if (bottle) {
      bottle.reactions[reactionType]++;
    }
  }
}

export const bottleService = new BottleService();

