/**
 * constants.ts
 * Static data like categories, FAQ questions, department lists, etc.
 */

export const CATEGORIES = [
    {
        name: 'Government Issues',
        description: 'Corruption, abuse of power, negligence by government officials',
        icon: 'Landmark'
    },
    {
        name: 'Public / Civilian Issues',
        description: 'Infrastructure damage, public safety hazards, environmental issues',
        icon: 'Users'
    }
];

export const DEPARTMENTS = [
    { value: 'police', label: 'Police Department' },
    { value: 'health', label: 'Ministry of Health' },
    { value: 'transport', label: 'Ministry of Transport' }
];

export const FAQ_ITEMS = [
    {
        question: "How do I file a complaint?",
        answer: "To file a complaint, go to the Home page and click on 'File Report'. Choose a category, fill in the title and description, and you can also upload proofs like photos or videos. Finally, click 'Submit Report'."
    },
    {
        question: "Can I file a complaint anonymously?",
        answer: "Yes, you can file anonymous reports by adjusting your privacy settings in the Profile section or by toggling the anonymous option when creating a report."
    },
    {
        question: "How long does it take to resolve a complaint?",
        answer: "Most complaints are reviewed within 48 hours. The resolution time depends on the nature of the issue and the department involved."
    },
    {
        question: "What is auto-routing?",
        answer: "Auto-routing is an AI-powered feature that analyzes your complaint description and automatically sends it to the most relevant government department for faster action."
    },
    {
        question: "What happens after I submit a complaint?",
        answer: "After submission, your complaint is assigned to a relevant officer and given a tracking ID. You can track its live progress through the 'My Reports' section."
    }
];
