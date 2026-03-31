// ============================================================
// FIREBASE CONFIGURATION & INITIALIZATION
// ============================================================
const firebaseConfig = {
    apiKey: "AIzaSyDZEvI38fPevW6aCmMNuyOD5-qhC1Kxtno",
    authDomain: "cs-portfolio-77a85.firebaseapp.com",
    projectId: "cs-portfolio-77a85",
    storageBucket: "cs-portfolio-77a85.appspot.com",
    messagingSenderId: "1051061696714",
    appId: "1:1051061696714:web:debe6a8237cc9c1e129c33",
    measurementId: "G-74Y1M2XRSQ"
};

try {
    firebase.initializeApp(firebaseConfig);
} catch (e) {
    console.log("Firebase already initialized:", e.message);
}

const auth = firebase.auth();
const db = firebase.firestore();
const storage = firebase.storage();

let currentUser = null;
let selectedFile = null;

// ============================================================
// CURRICULUM DATA
// ============================================================
const curriculumMap = {
    1: [
        { name: 'Computer Organisation and Architecture', code: 'ICT/CU/CS/CR/01/6/MA', core: true },
        { name: 'Operating Systems Configuration', code: 'ICT/CU/CS/CR/02/6/MA', core: true }
    ],
    2: [
        { name: 'Networking and Distributed Systems', code: 'ICT/CU/CS/CR/03/6/MA', core: true },
        { name: 'Graphics Design', code: 'ICT/CU/CS/CR/04/6/MA', core: true }
    ],
    3: [
        { name: 'Database Management', code: 'ICT/CU/CS/CR/05/6/MA', core: true },
        { name: 'Web Designing', code: 'ICT/CU/CS/CR/06/6/MA', core: true }
    ],
    4: [
        { name: 'Basic Electronic Skills', code: 'ICT/CU/CS/CC/01/6/MA', core: true },
        { name: 'Fundamentals of Programming', code: 'ICT/CU/CS/CC/02/6/MA', core: true },
        { name: 'Work Ethics and Practices', code: 'ICT/CU/CS/BC/02/6/MA', core: false }
    ],
    5: [
        { name: 'Entrepreneurial Skills', code: 'ICT/CU/CS/BC/03/6/MA', core: false },
        { name: 'Algorithms and Data Structures', code: 'ICT/CU/CS/CR/07/6/MA', core: true },
        { name: 'Mathematics for Computer Science', code: 'ICT/CU/CS/CC/03/6/MA', core: true }
    ],
    6: [
        { name: 'Communication Skills', code: 'ICT/CU/CS/BC/01/6/MA', core: false },
        { name: 'Information Systems Development', code: 'ICT/CU/CS/CR/08/6/MA', core: true },
        { name: 'Artificial Intelligence Concepts', code: 'ICT/CU/CS/CC/04/6/MA', core: true }
    ]
};

// ============================================================
// HARDCODED PAPERS — EDIT THE fileUrl TO MATCH YOUR ACTUAL FILES
// Format: 'FILES/YOUR_EXACT_FILENAME.pdf'
// For files you haven't uploaded yet, change fileUrl to 'EMPTY' — slot will show "Not yet uploaded"
// ============================================================
const papersData = [
    // ——— MODULE 1: Computer Organisation and Architecture ———
    { key: '1_ICT/CU/CS/CR/01/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/CR/01/6/MA', semester: 1, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'COMPUTER ARCHITECTURE AND ORGANIZATION CAT 1.pdf', fileUrl: 'FILES/COMPUTER%20ARCHITECTURE%20AND%20ORGANIZATION%20CAT%201.pdf' },
    { key: '1_ICT/CU/CS/CR/01/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/CR/01/6/MA', semester: 1, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'COMPUTER ARCHITECTURE AND ORGANIZATION CAT 2.pdf', fileUrl: 'FILES/COMPUTER%20ARCHITECTURE%20AND%20ORGANIZATION%20CAT%202.pdf' },
    { key: '1_ICT/CU/CS/CR/01/6/MA_mock_theory', unitCode: 'ICT/CU/CS/CR/01/6/MA', semester: 1, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'COMPUTER ARCHITECTURE AND ORGANIZATION MOCK.pdf', fileUrl: 'EMPTY' },
    { key: '1_ICT/CU/CS/CR/01/6/MA_cat1_practical', unitCode: 'ICT/CU/CS/CR/01/6/MA', semester: 1, label: 'Practical 1', type: 'cat1', mode: 'practical', fileType: 'pdf', fileName: 'COMPUTER ARCHITECTURE PRACTICAL 1.pdf', fileUrl: 'EMPTY' },
    { key: '1_ICT/CU/CS/CR/01/6/MA_cat2_practical', unitCode: 'ICT/CU/CS/CR/01/6/MA', semester: 1, label: 'Practical 2', type: 'cat2', mode: 'practical', fileType: 'pdf', fileName: 'COMPUTER ARCHITECTURE PRACTICAL 2.pdf', fileUrl: 'EMPTY' },
    { key: '1_ICT/CU/CS/CR/01/6/MA_mock_practical', unitCode: 'ICT/CU/CS/CR/01/6/MA', semester: 1, label: 'Practical 3', type: 'mock', mode: 'practical', fileType: 'pdf', fileName: 'COMPUTER ARCHITECTURE PRACTICAL 3.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 1: Operating Systems Configuration ———
    { key: '1_ICT/CU/CS/CR/02/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/CR/02/6/MA', semester: 1, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'OS CONFIGURATION CAT 1.pdf', fileUrl: 'FILES/OS%20CONFIGURATION%20CAT1.pdf' },
    { key: '1_ICT/CU/CS/CR/02/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/CR/02/6/MA', semester: 1, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'OS CONFIGURATION CAT 2.pdf', fileUrl: 'FILES/OS%20CONFIGURATION%20CAT2.pdf' },
    { key: '1_ICT/CU/CS/CR/02/6/MA_mock_theory', unitCode: 'ICT/CU/CS/CR/02/6/MA', semester: 1, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'OS CONFIGURATION MOCK.pdf', fileUrl: 'EMPTY' },
    { key: '1_ICT/CU/CS/CR/02/6/MA_cat1_practical', unitCode: 'ICT/CU/CS/CR/02/6/MA', semester: 1, label: 'Practical 1', type: 'cat1', mode: 'practical', fileType: 'pdf', fileName: 'OS CONFIGURATION PRACTICAL 1.pdf', fileUrl: 'EMPTY' },
    { key: '1_ICT/CU/CS/CR/02/6/MA_cat2_practical', unitCode: 'ICT/CU/CS/CR/02/6/MA', semester: 1, label: 'Practical 2', type: 'cat2', mode: 'practical', fileType: 'pdf', fileName: 'OS CONFIGURATION PRACTICAL 2.pdf', fileUrl: 'EMPTY' },
    { key: '1_ICT/CU/CS/CR/02/6/MA_mock_practical', unitCode: 'ICT/CU/CS/CR/02/6/MA', semester: 1, label: 'Practical 3', type: 'mock', mode: 'practical', fileType: 'pdf', fileName: 'OS CONFIGURATION PRACTICAL 3.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 2: Networking and Distributed Systems ———
    { key: '2_ICT/CU/CS/CR/03/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/CR/03/6/MA', semester: 2, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'NETWORKING CAT 1.pdf', fileUrl: 'EMPTY' },
    { key: '2_ICT/CU/CS/CR/03/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/CR/03/6/MA', semester: 2, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'NETWORKING CAT 2.pdf', fileUrl: 'EMPTY' },
    { key: '2_ICT/CU/CS/CR/03/6/MA_mock_theory', unitCode: 'ICT/CU/CS/CR/03/6/MA', semester: 2, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'NETWORKING MOCK.pdf', fileUrl: 'EMPTY' },
    { key: '2_ICT/CU/CS/CR/03/6/MA_cat1_practical', unitCode: 'ICT/CU/CS/CR/03/6/MA', semester: 2, label: 'Practical 1', type: 'cat1', mode: 'practical', fileType: 'pdf', fileName: 'NETWORKING PRACTICAL 1.pdf', fileUrl: 'EMPTY' },
    { key: '2_ICT/CU/CS/CR/03/6/MA_cat2_practical', unitCode: 'ICT/CU/CS/CR/03/6/MA', semester: 2, label: 'Practical 2', type: 'cat2', mode: 'practical', fileType: 'pdf', fileName: 'NETWORKING PRACTICAL 2.pdf', fileUrl: 'EMPTY' },
    { key: '2_ICT/CU/CS/CR/03/6/MA_mock_practical', unitCode: 'ICT/CU/CS/CR/03/6/MA', semester: 2, label: 'Practical 3', type: 'mock', mode: 'practical', fileType: 'pdf', fileName: 'NETWORKING PRACTICAL 3.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 2: Graphics Design ———
    { key: '2_ICT/CU/CS/CR/04/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/CR/04/6/MA', semester: 2, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'GRAPHICS DESIGN CAT 1.pdf', fileUrl: 'FILES/GRAPHICS%20DESIGN%20CAT1.pdf' },
    { key: '2_ICT/CU/CS/CR/04/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/CR/04/6/MA', semester: 2, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'GRAPHICS DESIGN CAT 2.pdf', fileUrl: 'FILES/GRAPHICS%20DESIGN%20CAT2.pdf' },
    { key: '2_ICT/CU/CS/CR/04/6/MA_mock_theory', unitCode: 'ICT/CU/CS/CR/04/6/MA', semester: 2, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'GRAPHICS DESIGN MOCK.pdf', fileUrl: 'EMPTY' },
    { key: '2_ICT/CU/CS/CR/04/6/MA_cat1_practical', unitCode: 'ICT/CU/CS/CR/04/6/MA', semester: 2, label: 'Practical 1', type: 'cat1', mode: 'practical', fileType: 'pdf', fileName: 'GRAPHICS DESIGN PRACTICAL 1.pdf', fileUrl: 'EMPTY' },
    { key: '2_ICT/CU/CS/CR/04/6/MA_cat2_practical', unitCode: 'ICT/CU/CS/CR/04/6/MA', semester: 2, label: 'Practical 2', type: 'cat2', mode: 'practical', fileType: 'pdf', fileName: 'GRAPHICS DESIGN PRACTICAL 2.pdf', fileUrl: 'EMPTY' },
    { key: '2_ICT/CU/CS/CR/04/6/MA_mock_practical', unitCode: 'ICT/CU/CS/CR/04/6/MA', semester: 2, label: 'Practical 3', type: 'mock', mode: 'practical', fileType: 'pdf', fileName: 'GRAPHICS DESIGN PRACTICAL 3.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 3: Database Management ———
    { key: '3_ICT/CU/CS/CR/05/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/CR/05/6/MA', semester: 3, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'DATABASE MANAGEMENT CAT 1.pdf', fileUrl: 'FILES/DATABASE%20MANAGEMENT%20CAT1.pdf' },
    { key: '3_ICT/CU/CS/CR/05/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/CR/05/6/MA', semester: 3, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'DATABASE MANAGEMENT CAT 2.pdf', fileUrl: 'FILES/DATABASE%20MANAGEMENT%20CAT2.pdf' },
    { key: '3_ICT/CU/CS/CR/05/6/MA_mock_theory', unitCode: 'ICT/CU/CS/CR/05/6/MA', semester: 3, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'DATABASE MANAGEMENT MOCK.pdf', fileUrl: 'EMPTY' },
    { key: '3_ICT/CU/CS/CR/05/6/MA_cat1_practical', unitCode: 'ICT/CU/CS/CR/05/6/MA', semester: 3, label: 'Practical 1', type: 'cat1', mode: 'practical', fileType: 'pdf', fileName: 'DATABASE MANAGEMENT PRACTICAL 1.pdf', fileUrl: 'EMPTY' },
    { key: '3_ICT/CU/CS/CR/05/6/MA_cat2_practical', unitCode: 'ICT/CU/CS/CR/05/6/MA', semester: 3, label: 'Practical 2', type: 'cat2', mode: 'practical', fileType: 'pdf', fileName: 'DATABASE MANAGEMENT PRACTICAL 2.pdf', fileUrl: 'EMPTY' },
    { key: '3_ICT/CU/CS/CR/05/6/MA_mock_practical', unitCode: 'ICT/CU/CS/CR/05/6/MA', semester: 3, label: 'Practical 3', type: 'mock', mode: 'practical', fileType: 'pdf', fileName: 'DATABASE MANAGEMENT PRACTICAL 3.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 3: Web Designing ———
    { key: '3_ICT/CU/CS/CR/06/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/CR/06/6/MA', semester: 3, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'WEB DESIGNING CAT 1.pdf', fileUrl: 'FILES/PERFOM%20WEB%20DESIGN%20CAT1.pdf' },
    { key: '3_ICT/CU/CS/CR/06/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/CR/06/6/MA', semester: 3, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'CAT 2 WEB DESIGN.pdf', fileUrl: 'FILES/CAT%2020WEB%20DESIGN.pdf' },
    { key: '3_ICT/CU/CS/CR/06/6/MA_mock_theory', unitCode: 'ICT/CU/CS/CR/06/6/MA', semester: 3, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'WEB DESIGN MOCK.pdf', fileUrl: 'EMPTY' },
    { key: '3_ICT/CU/CS/CR/06/6/MA_cat1_practical', unitCode: 'ICT/CU/CS/CR/06/6/MA', semester: 3, label: 'Practical 1', type: 'cat1', mode: 'practical', fileType: 'pdf', fileName: 'WEB DESIGN PRACTICAL 1.pdf', fileUrl: 'FILES/PERFOM%20WEB%20DESIGN%20PRACTICAL1.pdf' },
    { key: '3_ICT/CU/CS/CR/06/6/MA_cat2_practical', unitCode: 'ICT/CU/CS/CR/06/6/MA', semester: 3, label: 'Practical 2', type: 'cat2', mode: 'practical', fileType: 'pdf', fileName: 'WEB DESIGN PRACTICAL 2.pdf', fileUrl: 'EMPTY' },
    { key: '3_ICT/CU/CS/CR/06/6/MA_mock_practical', unitCode: 'ICT/CU/CS/CR/06/6/MA', semester: 3, label: 'Practical 3', type: 'mock', mode: 'practical', fileType: 'pdf', fileName: 'PRACTICAL 3 WEB DESIGN.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 4: Basic Electronic Skills ———
    { key: '4_ICT/CU/CS/CC/01/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/CC/01/6/MA', semester: 4, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'BASIC ELECTRONICS CAT 1.pdf', fileUrl: 'FILES/BASIC%20ELECTRONICS%20CAT%201.pdf' },
    { key: '4_ICT/CU/CS/CC/01/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/CC/01/6/MA', semester: 4, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'BASICS ELECTRONICS CAT 2.pdf', fileUrl: 'FILES/BASICS%20ELECTRONICS%20CAT%202.pdf' },
    { key: '4_ICT/CU/CS/CC/01/6/MA_mock_theory', unitCode: 'ICT/CU/CS/CC/01/6/MA', semester: 4, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'BASIC ELECTRONICS MOCK.pdf', fileUrl: 'EMPTY' },
    { key: '4_ICT/CU/CS/CC/01/6/MA_cat1_practical', unitCode: 'ICT/CU/CS/CC/01/6/MA', semester: 4, label: 'Practical 1', type: 'cat1', mode: 'practical', fileType: 'pdf', fileName: 'BASIC ELECTRONICS PRACTICAL 1.pdf', fileUrl: 'EMPTY' },
    { key: '4_ICT/CU/CS/CC/01/6/MA_cat2_practical', unitCode: 'ICT/CU/CS/CC/01/6/MA', semester: 4, label: 'Practical 2', type: 'cat2', mode: 'practical', fileType: 'pdf', fileName: 'BASIC ELECTRONICS PRACTICAL 2.pdf', fileUrl: 'EMPTY' },
    { key: '4_ICT/CU/CS/CC/01/6/MA_mock_practical', unitCode: 'ICT/CU/CS/CC/01/6/MA', semester: 4, label: 'Practical 3', type: 'mock', mode: 'practical', fileType: 'pdf', fileName: 'BASIC ELECTRONICS PRACTICAL 3.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 4: Fundamentals of Programming ———
    { key: '4_ICT/CU/CS/CC/02/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/CC/02/6/MA', semester: 4, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'PROGRAMMING CAT 1.pdf', fileUrl: 'EMPTY' },
    { key: '4_ICT/CU/CS/CC/02/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/CC/02/6/MA', semester: 4, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'PROGRAMMING CAT 2.pdf', fileUrl: 'EMPTY' },
    { key: '4_ICT/CU/CS/CC/02/6/MA_mock_theory', unitCode: 'ICT/CU/CS/CC/02/6/MA', semester: 4, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'PROGRAMMING MOCK.pdf', fileUrl: 'EMPTY' },
    { key: '4_ICT/CU/CS/CC/02/6/MA_cat1_practical', unitCode: 'ICT/CU/CS/CC/02/6/MA', semester: 4, label: 'Practical 1', type: 'cat1', mode: 'practical', fileType: 'pdf', fileName: 'PROGRAMMING PRACTICAL 1.pdf', fileUrl: 'EMPTY' },
    { key: '4_ICT/CU/CS/CC/02/6/MA_cat2_practical', unitCode: 'ICT/CU/CS/CC/02/6/MA', semester: 4, label: 'Practical 2', type: 'cat2', mode: 'practical', fileType: 'pdf', fileName: 'PROGRAMMING PRACTICAL 2.pdf', fileUrl: 'EMPTY' },
    { key: '4_ICT/CU/CS/CC/02/6/MA_mock_practical', unitCode: 'ICT/CU/CS/CC/02/6/MA', semester: 4, label: 'Practical 3', type: 'mock', mode: 'practical', fileType: 'pdf', fileName: 'PROGRAMMING PRACTICAL 3.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 4: Work Ethics and Practices (non-core, no practicals) ———
    { key: '4_ICT/CU/CS/BC/02/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/BC/02/6/MA', semester: 4, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'WORK ETHICS CAT 1.pdf', fileUrl: 'EMPTY' },
    { key: '4_ICT/CU/CS/BC/02/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/BC/02/6/MA', semester: 4, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'WORK ETHICS CAT 2.pdf', fileUrl: 'EMPTY' },
    { key: '4_ICT/CU/CS/BC/02/6/MA_mock_theory', unitCode: 'ICT/CU/CS/BC/02/6/MA', semester: 4, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'WORK ETHICS MOCK.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 5: Entrepreneurial Skills (non-core, no practicals) ———
    { key: '5_ICT/CU/CS/BC/03/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/BC/03/6/MA', semester: 5, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'ENTREPRENEURIAL CAT 1.pdf', fileUrl: 'EMPTY' },
    { key: '5_ICT/CU/CS/BC/03/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/BC/03/6/MA', semester: 5, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'ENTREPRENEURIAL CAT 2.pdf', fileUrl: 'EMPTY' },
    { key: '5_ICT/CU/CS/BC/03/6/MA_mock_theory', unitCode: 'ICT/CU/CS/BC/03/6/MA', semester: 5, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'ENTREPRENEURIAL MOCK.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 5: Algorithms and Data Structures ———
    { key: '5_ICT/CU/CS/CR/07/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/CR/07/6/MA', semester: 5, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'ALGORITHMS CAT 1.pdf', fileUrl: 'FILES/MATHS%20FOR%20COMPUTER%20SCIENCE%20CAT1.pdf' },
    { key: '5_ICT/CU/CS/CR/07/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/CR/07/6/MA', semester: 5, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'ALGORITHMS CAT 2.pdf', fileUrl: 'FILES/MATHS%20FOR%20COMPUTER%20SCIENCE%20CAT2.pdf' },
    { key: '5_ICT/CU/CS/CR/07/6/MA_mock_theory', unitCode: 'ICT/CU/CS/CR/07/6/MA', semester: 5, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'ALGORITHMS MOCK.pdf', fileUrl: 'EMPTY' },
    { key: '5_ICT/CU/CS/CR/07/6/MA_cat1_practical', unitCode: 'ICT/CU/CS/CR/07/6/MA', semester: 5, label: 'Practical 1', type: 'cat1', mode: 'practical', fileType: 'pdf', fileName: 'ALGORITHMS PRACTICAL 1.pdf', fileUrl: 'EMPTY' },
    { key: '5_ICT/CU/CS/CR/07/6/MA_cat2_practical', unitCode: 'ICT/CU/CS/CR/07/6/MA', semester: 5, label: 'Practical 2', type: 'cat2', mode: 'practical', fileType: 'pdf', fileName: 'ALGORITHMS PRACTICAL 2.pdf', fileUrl: 'EMPTY' },
    { key: '5_ICT/CU/CS/CR/07/6/MA_mock_practical', unitCode: 'ICT/CU/CS/CR/07/6/MA', semester: 5, label: 'Practical 3', type: 'mock', mode: 'practical', fileType: 'pdf', fileName: 'ALGORITHMS PRACTICAL 3.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 5: Mathematics for Computer Science ———
    { key: '5_ICT/CU/CS/CC/03/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/CC/03/6/MA', semester: 5, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'MATHS FOR COMPUTER SCIENCE CAT 1.pdf', fileUrl: 'FILES/MATHS%20FOR%20COMPUTER%20SCIENCE%20CAT1.pdf' },
    { key: '5_ICT/CU/CS/CC/03/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/CC/03/6/MA', semester: 5, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'MATHS FOR COMPUTER SCIENCE CAT 2.pdf', fileUrl: 'FILES/MATHS%20FOR%20COMPUTER%20SCIENCE%20CAT2.pdf' },
    { key: '5_ICT/CU/CS/CC/03/6/MA_mock_theory', unitCode: 'ICT/CU/CS/CC/03/6/MA', semester: 5, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'MATHS FOR COMPUTER SCIENCE MOCK.pdf', fileUrl: 'EMPTY' },
    { key: '5_ICT/CU/CS/CC/03/6/MA_cat1_practical', unitCode: 'ICT/CU/CS/CC/03/6/MA', semester: 5, label: 'Practical 1', type: 'cat1', mode: 'practical', fileType: 'pdf', fileName: 'MATHS FOR CS PRACTICAL 1.pdf', fileUrl: 'EMPTY' },
    { key: '5_ICT/CU/CS/CC/03/6/MA_cat2_practical', unitCode: 'ICT/CU/CS/CC/03/6/MA', semester: 5, label: 'Practical 2', type: 'cat2', mode: 'practical', fileType: 'pdf', fileName: 'MATHS FOR CS PRACTICAL 2.pdf', fileUrl: 'EMPTY' },
    { key: '5_ICT/CU/CS/CC/03/6/MA_mock_practical', unitCode: 'ICT/CU/CS/CC/03/6/MA', semester: 5, label: 'Practical 3', type: 'mock', mode: 'practical', fileType: 'pdf', fileName: 'MATHS FOR CS PRACTICAL 3.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 6: Communication Skills (non-core, no practicals) ———
    { key: '6_ICT/CU/CS/BC/01/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/BC/01/6/MA', semester: 6, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'COMMUNICATION SKILLS CAT 1.pdf', fileUrl: 'FILES/COMMUNICATION%20SKILLS%20CAT1.pdf' },
    { key: '6_ICT/CU/CS/BC/01/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/BC/01/6/MA', semester: 6, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'COMMUNICATION SKILLS CAT 2.pdf', fileUrl: 'FILES/COMMUNICATION%20SKILLS%20CAT2.pdf' },
    { key: '6_ICT/CU/CS/BC/01/6/MA_mock_theory', unitCode: 'ICT/CU/CS/BC/01/6/MA', semester: 6, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'COMMUNICATION SKILLS MOCK.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 6: Information Systems Development ———
    { key: '6_ICT/CU/CS/CR/08/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/CR/08/6/MA', semester: 6, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'INFO SYSTEMS CAT 1.pdf', fileUrl: 'EMPTY' },
    { key: '6_ICT/CU/CS/CR/08/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/CR/08/6/MA', semester: 6, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'INFO SYSTEMS CAT 2.pdf', fileUrl: 'EMPTY' },
    { key: '6_ICT/CU/CS/CR/08/6/MA_mock_theory', unitCode: 'ICT/CU/CS/CR/08/6/MA', semester: 6, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'INFO SYSTEMS MOCK.pdf', fileUrl: 'EMPTY' },
    { key: '6_ICT/CU/CS/CR/08/6/MA_cat1_practical', unitCode: 'ICT/CU/CS/CR/08/6/MA', semester: 6, label: 'Practical 1', type: 'cat1', mode: 'practical', fileType: 'pdf', fileName: 'INFO SYSTEMS PRACTICAL 1.pdf', fileUrl: 'EMPTY' },
    { key: '6_ICT/CU/CS/CR/08/6/MA_cat2_practical', unitCode: 'ICT/CU/CS/CR/08/6/MA', semester: 6, label: 'Practical 2', type: 'cat2', mode: 'practical', fileType: 'pdf', fileName: 'INFO SYSTEMS PRACTICAL 2.pdf', fileUrl: 'EMPTY' },
    { key: '6_ICT/CU/CS/CR/08/6/MA_mock_practical', unitCode: 'ICT/CU/CS/CR/08/6/MA', semester: 6, label: 'Practical 3', type: 'mock', mode: 'practical', fileType: 'pdf', fileName: 'INFO SYSTEMS PRACTICAL 3.pdf', fileUrl: 'EMPTY' },

    // ——— MODULE 6: Artificial Intelligence Concepts ———
    { key: '6_ICT/CU/CS/CC/04/6/MA_cat1_theory', unitCode: 'ICT/CU/CS/CC/04/6/MA', semester: 6, label: 'CAT 1', type: 'cat1', mode: 'theory', fileType: 'pdf', fileName: 'AI CONCEPTS CAT 1.pdf', fileUrl: 'FILES/AI%20CONCEPTS%20CAT1.pdf' },
    { key: '6_ICT/CU/CS/CC/04/6/MA_cat2_theory', unitCode: 'ICT/CU/CS/CC/04/6/MA', semester: 6, label: 'CAT 2', type: 'cat2', mode: 'theory', fileType: 'pdf', fileName: 'AI CONCEPTS CAT 2.pdf', fileUrl: 'FILES/AI%20CONCEPTS%20CAT2.pdf' },
    { key: '6_ICT/CU/CS/CC/04/6/MA_mock_theory', unitCode: 'ICT/CU/CS/CC/04/6/MA', semester: 6, label: 'Mock', type: 'mock', mode: 'theory', fileType: 'pdf', fileName: 'AI CONCEPTS MOCK.pdf', fileUrl: 'EMPTY' },
    { key: '6_ICT/CU/CS/CC/04/6/MA_cat1_practical', unitCode: 'ICT/CU/CS/CC/04/6/MA', semester: 6, label: 'Practical 1', type: 'cat1', mode: 'practical', fileType: 'pdf', fileName: 'AI CONCEPTS PRACTICAL 1.pdf', fileUrl: 'EMPTY' },
    { key: '6_ICT/CU/CS/CC/04/6/MA_cat2_practical', unitCode: 'ICT/CU/CS/CC/04/6/MA', semester: 6, label: 'Practical 2', type: 'cat2', mode: 'practical', fileType: 'pdf', fileName: 'AI CONCEPTS PRACTICAL 2.pdf', fileUrl: 'EMPTY' },
    { key: '6_ICT/CU/CS/CC/04/6/MA_mock_practical', unitCode: 'ICT/CU/CS/CC/04/6/MA', semester: 6, label: 'Practical 3', type: 'mock', mode: 'practical', fileType: 'pdf', fileName: 'AI CONCEPTS PRACTICAL 3.pdf', fileUrl: 'EMPTY' },
];

// ============================================================
// FILE ARCHIVE — your existing files listed for download
// ============================================================
const fileArchiveList = [
    'badge.pdf',
    'BASIC ELECTRONICS CAT 1.pdf',
    'BASICS ELECTRONICS CAT 2.pdf',
    'CAT 2 WEB DESIGN.pdf',
    'cisco cert1 web design.pdf',
    'COMMUNICATION SKILLS CAT 1.pdf',
    'COMMUNICATION SKILLS CAT 2.pdf',
    'COMPUTER ARCHITECTURE AND ORGANIZATION CAT 1.pdf',
    'COMPUTER ARCHITECTURE AND ORGANIZATION CAT 2.pdf',
    'MATHS FOR COMPUTER SCIENCE CAT 1.pdf',
    'MATHS FOR COMPUTER SCIENCE CAT 2.pdf',
    'PERFOM WEB DESIGN CAT 1.pdf',
    'PERFOM WEB DESIGN PRACTICAL 1.pdf',
    'PRACTICAL 3 WEB DESIGN.pdf',
    'Database Management practical 1.pdf',
];

// File mapping: maps FILES/ documents to their respective units and tabs
const filesMapping = [
    { file: 'COMPUTER ARCHITECTURE AND ORGANIZATION CAT 1.pdf', sem: 1, unitCode: 'ICT/CU/CS/CR/01/6/MA', type: 'cat1', mode: 'theory' },
    { file: 'COMPUTER ARCHITECTURE AND ORGANIZATION CAT 2.pdf', sem: 1, unitCode: 'ICT/CU/CS/CR/01/6/MA', type: 'cat2', mode: 'theory' },
    { file: 'BASIC ELECTRONICS CAT 1.pdf', sem: 4, unitCode: 'ICT/CU/CS/CC/01/6/MA', type: 'cat1', mode: 'theory' },
    { file: 'BASICS ELECTRONICS CAT 2.pdf', sem: 4, unitCode: 'ICT/CU/CS/CC/01/6/MA', type: 'cat2', mode: 'theory' },
    { file: 'PERFOM WEB DESIGN CAT 1.pdf', sem: 3, unitCode: 'ICT/CU/CS/CR/06/6/MA', type: 'cat1', mode: 'theory' },
    { file: 'CAT 2 WEB DESIGN.pdf', sem: 3, unitCode: 'ICT/CU/CS/CR/06/6/MA', type: 'cat2', mode: 'theory' },
    { file: 'PERFOM WEB DESIGN PRACTICAL 1.pdf', sem: 3, unitCode: 'ICT/CU/CS/CR/06/6/MA', type: 'cat1', mode: 'practical' },
    { file: 'PRACTICAL 3 WEB DESIGN.pdf', sem: 3, unitCode: 'ICT/CU/CS/CR/06/6/MA', type: 'mock', mode: 'practical' },
    { file: 'Database Management practical 1.pdf', sem: 3, unitCode: 'ICT/CU/CS/CR/05/6/MA', type: 'cat1', mode: 'practical' },
    { file: 'COMMUNICATION SKILLS CAT 1.pdf', sem: 6, unitCode: 'ICT/CU/CS/BC/01/6/MA', type: 'cat1', mode: 'theory' },
    { file: 'COMMUNICATION SKILLS CAT 2.pdf', sem: 6, unitCode: 'ICT/CU/CS/BC/01/6/MA', type: 'cat2', mode: 'theory' },
    { file: 'MATHS FOR COMPUTER SCIENCE CAT 1.pdf', sem: 5, unitCode: 'ICT/CU/CS/CC/03/6/MA', type: 'cat1', mode: 'theory' },
    { file: 'MATHS FOR COMPUTER SCIENCE CAT 2.pdf', sem: 5, unitCode: 'ICT/CU/CS/CC/03/6/MA', type: 'cat2', mode: 'theory' },
    { file: 'cisco cert1 web design.pdf', sem: 3, unitCode: 'ICT/CU/CS/CR/06/6/MA', type: 'cisco1', mode: 'cisco' },
];

let currentSemester = 1;

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileNav = document.getElementById('mobileNav');

    if (hamburgerBtn && mobileNav) {
        hamburgerBtn.addEventListener('click', () => {
            hamburgerBtn.classList.toggle('open');
            mobileNav.classList.toggle('open');
        });
        document.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('open');
                mobileNav.classList.remove('open');
            });
        });
    }

    const allSections = document.querySelectorAll('section[id]');
    const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    function updateActiveNav() {
        const scrollY = window.scrollY + 120;
        allSections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                allNavLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) link.classList.add('active');
                });
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav);

    // Render on load
    renderSemester(1);
    updateStats();
    renderFilesArchive();

    // Check authentication state on page load
    auth.onAuthStateChanged(user => {
        currentUser = user;
        if (user) {
            console.log("User logged in:", user.email);
        }
        updateAuthButton();
    });

    // Initialize Google Maps
    if (typeof google !== 'undefined' && google.maps) {
        setTimeout(() => initializeGoogleMap(), 100);
    }

    // Drag and drop functionality for upload
    const dropZone = document.getElementById('dropZone');
    if (dropZone) {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ['dragenter', 'dragover'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => dropZone.classList.add('dragover'), false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, () => dropZone.classList.remove('dragover'), false);
        });

        dropZone.addEventListener('drop', (e) => {
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                document.getElementById('fileInput').files = files;
                handleFileSelect({ target: { files: files } });
            }
        }, false);
    }
});

// ============================================================
// NAVIGATION
// ============================================================
function switchSemester(sem) {
    currentSemester = sem;
    document.querySelectorAll('.semester-tab').forEach(t => {
        t.classList.toggle('active', parseInt(t.dataset.semester) === sem);
    });
    renderSemester(sem);
}

// ============================================================
// RENDER SEMESTER
// ============================================================
function renderSemester(sem) {
    const container = document.getElementById('semesterContent');
    if (!container) return;
    const units = curriculumMap[sem];

    let html = `<div class="mb-8">
    <div class="flex items-center gap-3 mb-6">
      <div class="w-1 h-8 bg-[var(--accent)] rounded"></div>
      <div>
        <h2 class="text-2xl font-bold">Module ${sem}</h2>
        <p class="text-sm text-[var(--muted)] font-mono">KNQF Level 6 Units</p>
      </div>
    </div>
    <div class="grid gap-6">`;

    units.forEach((unit, index) => {
        const delay = index * 0.1;
        html += `
      <article class="card p-6" style="animation: fadeSlideIn 0.5s ease forwards ${delay}s; opacity: 0;">
        <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
          <div>
            <div class="flex items-center gap-2 mb-1 flex-wrap">
              <span class="unit-code-badge font-mono text-xs text-[var(--accent)] bg-[var(--accent-dim)] px-2 py-1 rounded">${unit.code}</span>
              <span class="text-xs text-[var(--muted)]">${unit.core ? 'Core' : 'Common'}</span>
            </div>
            <h3 class="text-lg font-semibold">${unit.name}</h3>
          </div>
        </div>

        <div class="flex gap-2 mb-4 border-b border-[var(--border)] pb-2 overflow-x-auto">
          <button class="sub-tab active" onclick="switchSubTab(this, 'theory-${unit.code}')">Theory</button>
          ${unit.core ? `<button class="sub-tab" onclick="switchSubTab(this, 'practical-${unit.code}')">Practical</button>` : ''}
          ${unit.core ? `<button class="sub-tab" onclick="switchSubTab(this, 'image-${unit.code}')">Image Evidence</button>` : ''}
          ${unit.core ? `<button class="sub-tab" onclick="switchSubTab(this, 'video-${unit.code}')">Video Evidence</button>` : ''}
          ${unit.core ? `<button class="sub-tab" onclick="switchSubTab(this, 'cisco-${unit.code}')">Cisco Cert</button>` : ''}
        </div>

        <div id="theory-${unit.code}" class="grid grid-cols-1 md:grid-cols-3 gap-3">
          ${renderSlot(sem, unit.code, 'cat1', 'CAT 1', 'theory')}
          ${renderSlot(sem, unit.code, 'cat2', 'CAT 2', 'theory')}
          ${renderSlot(sem, unit.code, 'mock', 'Mock', 'theory')}
        </div>

        ${unit.core ? `
        <div id="practical-${unit.code}" class="grid grid-cols-1 md:grid-cols-3 gap-3 hidden">
          ${renderSlot(sem, unit.code, 'cat1', 'Practical 1', 'practical')}
          ${renderSlot(sem, unit.code, 'cat2', 'Practical 2', 'practical')}
          ${renderSlot(sem, unit.code, 'mock', 'Practical 3', 'practical')}
        </div>

        <div id="image-${unit.code}" class="grid grid-cols-1 md:grid-cols-3 gap-3 hidden">
          ${renderSlot(sem, unit.code, 'img1', 'Image 1', 'image')}
          ${renderSlot(sem, unit.code, 'img2', 'Image 2', 'image')}
          ${renderSlot(sem, unit.code, 'img3', 'Image 3', 'image')}
        </div>

        <div id="video-${unit.code}" class="grid grid-cols-1 md:grid-cols-3 gap-3 hidden">
          ${renderSlot(sem, unit.code, 'vid1', 'Video 1', 'video')}
          ${renderSlot(sem, unit.code, 'vid2', 'Video 2', 'video')}
          ${renderSlot(sem, unit.code, 'vid3', 'Video 3', 'video')}
        </div>

        ${unit.core ? `
        <div id="cisco-${unit.code}" class="grid grid-cols-1 md:grid-cols-3 gap-3 hidden">
          ${renderSlot(sem, unit.code, 'cisco1', 'Cisco Cert 1', 'cisco')}
          ${renderSlot(sem, unit.code, 'cisco2', 'Cisco Cert 2', 'cisco')}
          ${renderSlot(sem, unit.code, 'cisco3', 'Cisco Cert 3', 'cisco')}
        </div>
        ` : ''}
        ` : ''}`
    });

    html += '</div></div>';
    container.innerHTML = html;
}

function switchSubTab(btn, targetId) {
    const parent = btn.closest('article');
    parent.querySelectorAll('.sub-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    parent.querySelectorAll('[id^="theory-"],[id^="practical-"],[id^="image-"],[id^="video-"],[id^="cisco-"]').forEach(g => g.classList.add('hidden'));
    document.getElementById(targetId).classList.remove('hidden');
}

// ============================================================
// RENDER SLOT
// ============================================================
function renderSlot(sem, unitCode, type, label, mode) {
    // First, check if file exists in FILES mapping
    const fileMapping = filesMapping.find(f => f.sem === sem && f.unitCode === unitCode && f.type === type && f.mode === mode);
    if (fileMapping) {
        return renderFileCard(fileMapping.file, type, mode);
    }
    
    // Otherwise, check papersData
    const key = `${sem}_${unitCode}_${type}_${mode}`;
    const paper = papersData.find(p => p.key === key);
    if (paper && paper.fileUrl !== 'EMPTY') return renderPaperCard(paper);
    return renderEmptySlot(sem, unitCode, type, label, mode);
}

function renderFileCard(fileName, type, mode) {
    const badgeStyle = mode === 'video' ? 'background:rgba(168,85,247,0.2);color:#a855f7;' :
        mode === 'image' ? 'background:rgba(0,200,255,0.2);color:#00c8ff;' : '';
    
    const fileUrl = `FILES/${encodeURIComponent(fileName)}`;

    return `
      <div class="bg-[var(--bg)] rounded-lg p-3 border border-[var(--border)]">
        <div class="flex items-center justify-between mb-2">
          <span class="type-badge" style="${badgeStyle}">Local</span>
        </div>
        <div class="paper-card mt-2" style="animation-delay:0.1s">
          <div class="flex items-center gap-3">
            <div class="file-icon w-10 h-10 rounded bg-[var(--accent-dim)] flex items-center justify-center">
              <svg class="w-5 h-5 text-[var(--accent)]" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"/></svg>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm truncate">${fileName}</p>
              <p class="text-xs text-[var(--muted)]">PDF File</p>
            </div>
          </div>
          <div class="flex gap-2 mt-3">
            <a href="${fileUrl}" target="_blank" class="btn-secondary text-xs flex-1 text-center">Open</a>
            <a href="${fileUrl}" download class="btn-secondary text-xs flex-1 text-center">Download</a>
          </div>
        </div>
      </div>`;
}

function renderPaperCard(paper) {
    const badgeStyle = paper.mode === 'video' ? 'background:rgba(168,85,247,0.2);color:#a855f7;' :
        paper.mode === 'image' ? 'background:rgba(0,200,255,0.2);color:#00c8ff;' : '';

    return `
      <div class="bg-[var(--bg)] rounded-lg p-3 border border-[var(--border)]">
        <div class="flex items-center justify-between mb-2">
          <span class="type-badge" style="${badgeStyle}">${paper.label}</span>
        </div>
        <div class="paper-card mt-2" style="animation-delay:0.1s">
          <div class="flex items-center gap-3">
            <div class="file-icon w-10 h-10 rounded bg-[var(--accent-dim)] flex items-center justify-center">
              ${paper.fileType === 'pdf' ? '<svg class="w-5 h-5 text-[var(--accent)]" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6z"/></svg>' :
            paper.fileType === 'video' ? '<svg class="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 24 24"><path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/></svg>' :
                '<svg class="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 24 24"><path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></svg>'}
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm truncate">${paper.fileName}</p>
              <p class="text-xs text-[var(--muted)]">${paper.fileType.toUpperCase()}</p>
            </div>
          </div>
          <div class="flex gap-2 mt-3">
            <button onclick="viewPaper('${paper.key}')" class="btn-secondary text-xs flex-1">View</button>
            <a href="${paper.fileUrl}" target="_blank" class="btn-secondary text-xs flex-1 text-center">Download</a>
          </div>
        </div>
      </div>`;
}

function renderEmptySlot(sem, unitCode, type, label, mode) {
    return `
      <div class="bg-[var(--bg)] rounded-lg p-3 border border-dashed border-[var(--border)]">
        <div class="flex items-center justify-between mb-2">
          <span class="type-badge">${label}</span>
        </div>
        <div class="mt-2 py-4 border border-dashed border-[var(--border)] rounded-lg text-center text-[var(--muted)] text-sm flex items-center justify-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
          Not yet uploaded
        </div>
      </div>`;
}

// ============================================================
// VIEW PAPER
// ============================================================
function viewPaper(key) {
    const paper = papersData.find(p => p.key === key);
    if (!paper || paper.fileUrl === 'EMPTY') {
        showNotification('File not yet uploaded.');
        return;
    }

    const modal = document.getElementById('viewModal');
    const title = document.getElementById('viewTitle');
    const content = document.getElementById('viewContent');

    title.textContent = `${paper.fileName}`;

    if (paper.fileType === 'pdf') {
        content.innerHTML = `<iframe src="${paper.fileUrl}" class="w-full h-96 rounded-lg"></iframe><div class="mt-4 flex gap-3"><a href="${paper.fileUrl}" target="_blank" class="btn-primary flex-1 text-center">Open PDF</a><button onclick="closeViewModal()" class="btn-secondary flex-1">Close</button></div>`;
    } else if (paper.fileType === 'video') {
        content.innerHTML = `<video controls class="w-full rounded-lg max-h-96"><source src="${paper.fileUrl}" type="video/mp4">Browser does not support video.</video><div class="mt-4 flex gap-3"><a href="${paper.fileUrl}" target="_blank" class="btn-primary flex-1 text-center">Download</a><button onclick="closeViewModal()" class="btn-secondary flex-1">Close</button></div>`;
    } else {
        content.innerHTML = `<img src="${paper.fileUrl}" alt="${paper.fileName}" class="w-full rounded-lg"><div class="mt-4 flex gap-3"><a href="${paper.fileUrl}" target="_blank" class="btn-primary flex-1 text-center">Open Image</a><button onclick="closeViewModal()" class="btn-secondary flex-1">Close</button></div>`;
    }
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeViewModal() {
    document.getElementById('viewModal').classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================================
// AUTHENTICATION FUNCTIONS
// ============================================================
// ============================================================
// AUTHENTICATION FUNCTIONS
// ============================================================
function handleAuthClick() {
    if (currentUser) {
        logout();
    } else {
        login();
    }
}

const login = async () => {
    const provider = new firebase.auth.GoogleAuthProvider();
    try {
        const result = await auth.signInWithPopup(provider);
        currentUser = result.user;
        console.log("Logged in as:", result.user.email);
        updateAuthButton();
        showNotification("Login successful!");
    } catch (error) {
        console.error("Login error:", error);
        showNotification("Login failed: " + error.message);
    }
};

const logout = async () => {
    try {
        await auth.signOut();
        currentUser = null;
        updateAuthButton();
        showNotification("Logged out successfully!");
        location.reload();
    } catch (error) {
        console.error("Logout error:", error);
        showNotification("Logout failed: " + error.message);
    }
};

function updateAuthButton() {
    const btn = document.getElementById('authBtn');
    const text = document.getElementById('authText');
    const icon = document.getElementById('loginIcon');

    if (!btn) return;

    if (currentUser) {
        const name = currentUser.email.split('@')[0];
        text.textContent = `Logout (${name})`;
        if (icon) {
            icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>';
        }
    } else {
        text.textContent = 'Login to Upload';
        if (icon) {
            icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/>';
        }
    }
}

// ============================================================
// MODAL FUNCTIONS
// ============================================================
function openUploadModal() {
    if (!currentUser) {
        showNotification("Please login first to upload papers.");
        return;
    }
    document.getElementById('uploadModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeUploadModal() {
    document.getElementById('uploadModal').classList.remove('active');
    document.body.style.overflow = '';
    resetForm();
}

function closeModalOnOverlay(event) {
    if (event.target === event.currentTarget) closeUploadModal();
}

function resetForm() {
    const form = document.getElementById('uploadForm');
    if (form) form.reset();
    const fileLabel = document.getElementById('fileLabel');
    if (fileLabel) fileLabel.textContent = 'Drag & drop or click to select';
    selectedFile = null;
}

function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        const validTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png', 'video/mp4'];
        if (!validTypes.includes(file.type)) {
            showNotification('Please select a valid file (PDF, Image, or Video)');
            return;
        }
        if (file.size > 50 * 1024 * 1024) { // 50MB limit
            showNotification('File size must be less than 50MB');
            return;
        }
        selectedFile = file;
        const fileLabel = document.getElementById('fileLabel');
        if (fileLabel) fileLabel.textContent = file.name;
    }
}

function handleUpload(event) {
    event.preventDefault();

    if (!currentUser) {
        showNotification("Please login to upload papers.");
        return;
    }

    if (!selectedFile) {
        showNotification('Please select a file to upload');
        return;
    }

    const semester = parseInt(document.getElementById('uploadSemester').value);
    const unitCode = document.getElementById('uploadUnitCode').value;
    const type = document.getElementById('uploadType').value;
    const mode = document.getElementById('uploadMode').value;

    if (!semester || !unitCode || !type || !mode) {
        showNotification('Please fill in all required fields');
        return;
    }

    showNotification("Uploading... please wait.");

    const fileName = `${unitCode}_${type}_${mode}_${Date.now()}.${selectedFile.name.split('.').pop()}`;
    const storageRef = storage.ref(`papers/${semester}/${fileName}`);

    const uploadTask = storageRef.put(selectedFile);

    uploadTask.on(
        'state_changed',
        (snapshot) => {
            const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
            console.log('Upload is ' + progress + '% done');
        },
        (error) => {
            console.error(error);
            showNotification("Upload failed: " + error.message);
        },
        async () => {
            const downloadURL = await uploadTask.snapshot.ref.getDownloadURL();
            
            // Save to Firestore
            try {
                await db.collection('papers').add({
                    semester: semester,
                    unitCode: unitCode,
                    type: type,
                    mode: mode,
                    fileName: selectedFile.name,
                    fileUrl: downloadURL,
                    fileType: selectedFile.type.includes('pdf') ? 'pdf' : (selectedFile.type.includes('video') ? 'video' : 'image'),
                    uploadedBy: currentUser.email,
                    uploadedAt: firebase.firestore.FieldValue.serverTimestamp()
                });

                closeUploadModal();
                showNotification('Paper uploaded successfully!');
                // Reload page to show new paper
                setTimeout(() => location.reload(), 1500);
            } catch (error) {
                console.error("Firestore error:", error);
                showNotification("Failed to save paper info: " + error.message);
            }
        }
    );
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'fixed bottom-4 right-4 bg-[var(--accent)] text-[var(--bg)] px-6 py-3 rounded-lg font-semibold z-[200]';
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2500);
}

// ============================================================
// UPLOAD FORM HELPER FUNCTIONS
// ============================================================
function populateUnits() {
    const semesterSelect = document.getElementById('uploadSemester');
    const unitSelect = document.getElementById('uploadUnitCode');

    if (!semesterSelect || !unitSelect) return;

    const semester = parseInt(semesterSelect.value);
    unitSelect.innerHTML = '<option value="">Select Unit</option>';

    if (semester && curriculumMap[semester]) {
        curriculumMap[semester].forEach(unit => {
            const option = document.createElement('option');
            option.value = unit.code;
            option.textContent = `${unit.name} (${unit.code})`;
            unitSelect.appendChild(option);
        });
    }
}

// ============================================================
// FILE ARCHIVE
// ============================================================
function renderFilesArchive() {
    const archive = document.getElementById('fileArchive');
    if (!archive) return;
    archive.innerHTML = '';

    fileArchiveList.forEach(fileName => {
        const encodedName = encodeURIComponent(fileName);
        const card = document.createElement('a');
        card.href = `FILES/${encodedName}`;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
        card.className = 'bg-[var(--bg-elevated)] rounded-lg p-4 border border border-[var(--border)] hover:border-[var(--accent)] hover:shadow-lg transition-all cursor-pointer';
        card.innerHTML = `
            <div class="text-sm font-semibold text-[var(--fg)]">${fileName}</div>
            <div class="text-xs text-[var(--muted)] mt-1">Click to open / download</div>
        `;
        archive.appendChild(card);
    });
}

// ============================================================
// STATS
// ============================================================
function updateStats() {
    const linked = papersData.filter(p => p.fileUrl !== 'EMPTY');
    document.getElementById('totalPapers').textContent = linked.length;
    const uniqueUnits = new Set(linked.map(p => p.unitCode));
    document.getElementById('totalUnits').textContent = uniqueUnits.size;
}

// ============================================================
// NOTIFICATIONS & UTILITIES
// ============================================================
function showNotification(message) {
    document.querySelectorAll('.app-notification').forEach(n => n.remove());
    const n = document.createElement('div');
    n.className = 'app-notification fixed bottom-4 right-4 bg-[var(--accent)] text-[var(--bg)] px-6 py-3 rounded-lg font-semibold z-[200]';
    n.style.transition = 'opacity 0.3s ease';
    n.textContent = message;
    document.body.appendChild(n);
    setTimeout(() => { n.style.opacity = '0'; setTimeout(() => n.remove(), 300); }, 2500);
}

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeViewModal();
});