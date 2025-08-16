
import { Week } from '../types';

// NOTE: Months are 0-indexed in JavaScript Dates (0=Jan, 9=Oct)
export const scheduleData: Week[] = [
  // Quarter 1
  {
    weekNumber: 1,
    startDate: new Date('2025-09-29'),
    days: {
      monday: { dateStr: "9/29", topic: "No Class" },
      thursday: { 
        dateStr: "10/2", 
        topic: "Introduction to Course",
        details: "Learn about the course: Moodle / Xreading / Quizlet",
        homework: [
          { id: "w1-hw1", description: "Buy X-reading card", dueDate: new Date('2025-10-05T23:59:59') },
          { id: "w1-hw2", description: "Purchase NEW MC3 textbook", dueDate: new Date('2025-10-05T23:59:59') },
          { id: "w1-hw3", description: "Complete 'All About Me' survey", dueDate: new Date('2025-10-05T23:59:59') },
        ]
      }
    },
  },
  {
    weekNumber: 2,
    startDate: new Date('2025-10-06'),
    days: {
      monday: {
        dateStr: "10/6",
        topic: "Textbook & Xreading Onboarding",
        details: "Set up Xreading / Book Clubs Intro / Textbook Intro",
        homework: [
          { id: "w2-hw1", description: "U1R1 pre-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183041", dueDate: new Date('2025-10-08T23:59:59'), points: "1%" },
        ]
      },
      thursday: {
        dateStr: "10/9",
        topic: "U1R1: The State of the World’s Health (p.2–6)",
        homework: [
          { id: "w2-hw2", description: "U1R1 post-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183042", dueDate: new Date('2025-10-12T23:59:59'), points: "0.5%" },
        ]
      }
    }
  },
  {
    weekNumber: 3,
    startDate: new Date('2025-10-13'),
    days: {
      monday: {
        dateStr: "10/13",
        topic: "U1R1: The State of the World’s Health (p.11 & 13)",
        homework: [
          { id: "w3-hw1", description: "R1 Response", link: "https://lms.apu.ac.jp/mod/url/view.php?id=183150", dueDate: new Date('2025-10-15T23:59:59'), points: "1.5%" },
          { id: "w3-hw2", description: "U1R3 pre-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183046", dueDate: new Date('2025-10-15T23:59:59'), points: "1%" }
        ]
      },
      thursday: {
        dateStr: "10/16",
        topic: "U1R3: Medicine and Genetic Research (p.22–26)",
        homework: [
          { id: "w3-hw3", description: "U1R3 post-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183047", dueDate: new Date('2025-10-19T23:59:59'), points: "0.5%" }
        ]
      }
    }
  },
  {
    weekNumber: 4,
    startDate: new Date('2025-10-20'),
    days: {
      monday: {
        dateStr: "10/20",
        topic: "U1R3: Medicine and Genetic Research (p.31 & 33)",
        homework: [
          { id: "w4-hw1", description: "R3 Response", link: "https://lms.apu.ac.jp/mod/url/view.php?id=183149", dueDate: new Date('2025-10-22T23:59:59'), points: "1.5%" },
          { id: "w4-hw2", description: "U1 Practice test", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183043", dueDate: new Date('2025-10-22T23:59:59'), points: "2%" }
        ]
      },
      thursday: {
        dateStr: "10/23",
        topic: "Unit 1 Reading and Vocabulary Test",
        homework: [
          { id: "w4-hw3", description: "Finish Book Club #1 Role Sheet", link: "https://lms.apu.ac.jp/mod/assign/view.php?id=183170", dueDate: new Date('2025-10-26T23:59:59'), points: "2%" }
        ]
      }
    }
  },
  {
    weekNumber: 5,
    startDate: new Date('2025-10-27'),
    days: {
      monday: {
        dateStr: "10/27",
        topic: "Xreading Book Club Discussions #1",
        homework: [
          { id: "w5-hw1", description: "Book Club #1 Reflection", link: "https://lms.apu.ac.jp/mod/assign/view.php?id=183170", dueDate: new Date('2025-10-29T23:59:59'), points: "2%" },
          { id: "w5-hw2", description: "U2R1 Pre-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183096", dueDate: new Date('2025-10-29T23:59:59'), points: "1%" }
        ]
      },
      thursday: {
        dateStr: "10/30",
        topic: "U2R1: The Age of Immigration (p.64–68)",
        homework: [
          { id: "w5-hw3", description: "U2R1 post-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183098", dueDate: new Date('2025-11-02T23:59:59'), points: "0.5%" }
        ]
      }
    }
  },
  {
    weekNumber: 6,
    startDate: new Date('2025-11-03'),
    days: {
      monday: {
        dateStr: "11/3",
        topic: "U2R1: The Age of Immigration (p.73 & 75)",
        homework: [
          { id: "w6-hw1", description: "R1 Response", link: "https://lms.apu.ac.jp/mod/url/view.php?id=183153", dueDate: new Date('2025-11-05T23:59:59'), points: "1.5%" },
          { id: "w6-hw2", description: "U2R3 pre-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183101", dueDate: new Date('2025-11-05T23:59:59'), points: "1%" }
        ]
      },
      thursday: {
        dateStr: "11/6",
        topic: "U2R3: The Meeting of Cultures (p.84–88)",
        homework: [
          { id: "w6-hw3", description: "U2R3 post-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183103", dueDate: new Date('2025-11-09T23:59:59'), points: "0.5%" }
        ]
      }
    }
  },
  {
    weekNumber: 7,
    startDate: new Date('2025-11-10'),
    days: {
      monday: {
        dateStr: "11/10",
        topic: "U2R3: The Meeting of Cultures (p.94 & 96)",
        homework: [
          { id: "w7-hw1", description: "R3 Response", link: "https://lms.apu.ac.jp/mod/url/view.php?id=183154", dueDate: new Date('2025-11-12T23:59:59'), points: "1.5%" },
          { id: "w7-hw2", description: "U2 Practice test", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183105", dueDate: new Date('2025-11-12T23:59:59'), points: "2%" }
        ]
      },
      thursday: {
        dateStr: "11/13",
        topic: "Unit 2 Reading and Vocabulary Test",
        homework: [
          { id: "w7-hw3", description: "Finish Book Club #2 Role Sheet", link: "https://lms.apu.ac.jp/mod/assign/view.php?id=183173", dueDate: new Date('2025-11-16T23:59:59'), points: "2%" }
        ]
      }
    }
  },
  {
    weekNumber: 8,
    startDate: new Date('2025-11-17'),
    days: {
      monday: {
        dateStr: "11/17",
        topic: "Xreading Book Club Discussions #2",
        homework: [
          { id: "w8-hw1", description: "Book Club #2 Reflection", link: "https://lms.apu.ac.jp/mod/assign/view.php?id=183173", dueDate: new Date('2025-11-17T23:59:59'), points: "2%" }
        ]
      },
      thursday: {
        dateStr: "11/20",
        topic: "Quarter break begins 11/19"
      }
    }
  },
  // Quarter 2
  {
    weekNumber: 9,
    startDate: new Date('2025-11-24'),
    days: {
      monday: {
        dateStr: "11/24",
        topic: "Q1 Exam Period / Break",
      },
      thursday: {
        dateStr: "11/27",
        topic: "Q1 Conferences",
        details: "Start U3 / Start Xreading",
        homework: [
          { id: "w9-hw1", description: "U3R1 pre-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183110", dueDate: new Date('2025-11-30T23:59:59'), points: "1%" }
        ]
      }
    }
  },
  {
    weekNumber: 10,
    startDate: new Date('2025-12-01'),
    days: {
      monday: {
        dateStr: "12/1",
        topic: "U3R1: When Does Language Learning Begin? (p.126–130)",
        homework: [
          { id: "w10-hw1", description: "U3R1 post-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183112", dueDate: new Date('2025-12-03T23:59:59'), points: "0.5%" }
        ]
      },
      thursday: {
        dateStr: "12/4",
        topic: "U3R1: When Does Language Learning Begin? (p.135 & 137)",
        homework: [
          { id: "w10-hw2", description: "R1 Response", link: "https://lms.apu.ac.jp/mod/url/view.php?id=183184", dueDate: new Date('2025-12-07T23:59:59'), points: "1.5%" },
          { id: "w10-hw3", description: "U3R3 pre-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183114", dueDate: new Date('2025-12-07T23:59:59'), points: "1%" }
        ]
      }
    }
  },
  {
    weekNumber: 11,
    startDate: new Date('2025-12-08'),
    days: {
      monday: {
        dateStr: "12/8",
        topic: "U3R3: Rules of Speaking (p.147–150)",
        homework: [
          { id: "w11-hw1", description: "U3R3 post-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183116", dueDate: new Date('2025-12-10T23:59:59'), points: "0.5%" }
        ]
      },
      thursday: {
        dateStr: "12/11",
        topic: "U3R3: Rules of Speaking (p.155 & 157)",
        homework: [
          { id: "w11-hw2", description: "R3 Response", link: "https://lms.apu.ac.jp/mod/url/view.php?id=183185", dueDate: new Date('2025-12-14T23:59:59'), points: "1.5%" },
          { id: "w11-hw3", description: "U3 Practice Test", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183118", dueDate: new Date('2025-12-14T23:59:59'), points: "2%" }
        ]
      }
    }
  },
  {
    weekNumber: 12,
    startDate: new Date('2025-12-15'),
    days: {
      monday: {
        dateStr: "12/15",
        topic: "Unit 3 Reading and Vocabulary Test",
        homework: [
          { id: "w12-hw1", description: "Finish Book Club #3 Role Sheet", link: "https://lms.apu.ac.jp/mod/assign/view.php?id=183171", dueDate: new Date('2025-12-17T23:59:59'), points: "2%" }
        ]
      },
      thursday: {
        dateStr: "12/18",
        topic: "Xreading Book Club Discussions #3",
        homework: [
          { id: "w12-hw2", description: "Book Club #3 Reflection", link: "https://lms.apu.ac.jp/mod/assign/view.php?id=183171", dueDate: new Date('2025-12-21T23:59:59'), points: "2%" },
          { id: "w12-hw3", description: "U4R1 Pre-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183123", dueDate: new Date('2025-12-21T23:59:59'), points: "1%" }
        ]
      }
    }
  },
   {
    weekNumber: 13,
    startDate: new Date('2025-12-22'),
    days: {
      monday: {
        dateStr: "12/22",
        topic: "U4R1: Ecology, Overpopulation and Economic Development",
        homework: [
          { id: "w13-hw1", description: "U4R1 post-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183125", dueDate: new Date('2026-01-07T23:59:59'), points: "0.5%" }
        ]
      },
      thursday: {
        dateStr: "12/25",
        topic: "Winter Break",
      }
    }
  },
  {
    weekNumber: 14,
    startDate: new Date('2026-01-05'),
    days: {
       monday: {
        dateStr: "1/5",
        topic: "Winter Break",
      },
      thursday: {
        dateStr: "1/8",
        topic: "U4R1: Ecology, Overpopulation and Economic Development",
        homework: [
          { id: "w14-hw1", description: "R1 Response", link: "https://lms.apu.ac.jp/mod/url/view.php?id=183193", dueDate: new Date('2026-01-11T23:59:59'), points: "1.5%" },
          { id: "w14-hw2", description: "U4R3 pre-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183127", dueDate: new Date('2026-01-11T23:59:59'), points: "1%" }
        ]
      }
    }
  },
  {
    weekNumber: 15,
    startDate: new Date('2026-01-12'),
    days: {
      monday: {
        dateStr: "1/12",
        topic: "U4R3: Biodiversity and Tropical Rain Forests",
        homework: [
          { id: "w15-hw1", description: "U4R3 post-reading", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183129", dueDate: new Date('2026-01-14T23:59:59'), points: "0.5%" }
        ]
      },
      thursday: {
        dateStr: "1/15",
        topic: "U4R3: Biodiversity and Tropical Rain Forests",
        homework: [
          { id: "w15-hw2", description: "R3 Response", link: "https://lms.apu.ac.jp/mod/url/view.php?id=183194", dueDate: new Date('2026-01-21T23:59:59'), points: "1.5%" },
          { id: "w15-hw3", description: "U4 Practice Test", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183132", dueDate: new Date('2026-01-21T23:59:59'), points: "2%" }
        ]
      }
    }
  },
  {
    weekNumber: 16,
    startDate: new Date('2026-01-19'),
    days: {
      monday: {
        dateStr: "1/19",
        topic: "Xreading Presentation Intro & Semester Wrap-up",
        homework: [
          { id: "w16-hw1", description: "U4 Practice Test", link: "https://lms.apu.ac.jp/mod/quiz/view.php?id=183132", dueDate: new Date('2026-01-21T23:59:59'), points: "2%" },
          { id: "w16-hw2", description: "Start Xreading Presentation", link: "https://lms.apu.ac.jp/mod/assign/view.php?id=183176", dueDate: new Date('2026-01-26T23:59:59') }
        ]
      },
      thursday: {
        dateStr: "1/22",
        topic: "Unit 4 Reading and Vocabulary Test",
        homework: [
          { id: "w16-hw3", description: "Submit Xreading Presentation", link: "https://lms.apu.ac.jp/mod/assign/view.php?id=183176", dueDate: new Date('2026-01-26T23:59:59'), points: "2%" }
        ]
      }
    }
  },
  {
    weekNumber: 17,
    startDate: new Date('2026-01-26'),
    days: {
      monday: {
        dateStr: "1/26",
        topic: "Xreading Book Club Presentations #4",
        homework: [
           { id: "w17-hw1", description: "Xreading Presentation", link: "https://lms.apu.ac.jp/mod/assign/view.php?id=183176", dueDate: new Date('2026-01-26T23:59:59'), points: "2%" },
           { id: "w17-hw2", description: "Course Evaluation Surveys", dueDate: new Date('2026-01-26T23:59:59')}
        ]
      },
      thursday: {
        dateStr: "1/29",
        topic: "Finals Week"
      }
    }
  }
];
