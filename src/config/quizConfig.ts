export interface QuizOption {
  label: string;
  image?: string;
  icon?: string;
}

export interface QuizStep {
  id: string;
  title: string;
  description: string;
  options: QuizOption[];
  type: "text" | "image";
}

export interface LeadFormField {
  name: string;
  label: string;
  type: "text" | "tel" | "email";
  placeholder: string;
  validation: {
    required: boolean;
    pattern?: RegExp;
    message: string;
  };
}

export const quizSteps: QuizStep[] = [
  {
    id: "familiarity",
    title: "Let's start with a little about you",
    description: "How familiar are you with holiday home ownership?",
    type: "text",
    options: [
      { label: "I'm new to holiday home ownership", icon: "star" },
      { label: "I currently own or have owned a holiday home before", icon: "key" },
    ],
  },
  {
    id: "interest",
    title: "What's prompted your interest in ownership with Meadow Bay?",
    description: "Choose the option that best matches where you are right now.",
    type: "text",
    options: [
      { label: "I've stayed at holiday parks and want a place of my own", icon: "home" },
      { label: "Friends or family have recommended ownership to me", icon: "users" },
      { label: "I'm looking for a place to escape to more often", icon: "sun" },
      { label: "I came across Meadow Bay online or through advertising", icon: "globe" },
      { label: "I'm exploring a lifestyle change and want to know more", icon: "compass" },
      { label: "I'd like to understand part exchange options", icon: "refresh" },
      { label: "I'm enquiring on behalf of a business or organisation", icon: "briefcase" },
      { label: "Other", icon: "dots" },
    ],
  },
  {
    id: "park",
    title: "Which Meadow Bay park are you most interested in?",
    description: "Select the location that interests you most.",
    type: "image",
    options: [
      { label: "Billing Aquadrome, Northamptonshire", image: "/images/billingaquadrome.png" },
      { label: "Hayling Island, Hampshire", image: "/images/haylingisland.png" },
      { label: "Golden Leas, Minster on Sea", image: "/images/goldenleas.png" },
      { label: "Hollybush Farm, Minster on Sea", image: "/images/holybush.png" },
    ],
  },
  {
    id: "usage",
    title: "Who do you imagine enjoying your holiday home with?",
    description: "Choose the option that best fits how you'd use it.",
    type: "text",
    options: [
      { label: "Mainly for me", icon: "user" },
      { label: "Mostly for the two of us", icon: "heart" },
      { label: "For my immediate family", icon: "users" },
      { label: "For the wider family too", icon: "home" },
      { label: "To share with friends", icon: "sun" },
      { label: "Other", icon: "dots" },
    ],
  },
  {
    id: "journey",
    title: "Where are you in your ownership journey?",
    description: "This helps us understand the best next step for you.",
    type: "text",
    options: [
      { label: "I'd like to visit a park and explore the options available", icon: "map" },
      { label: "I'd like to speak to someone about ownership", icon: "phone" },
      { label: "I'm still researching and would like to stay informed", icon: "search" },
      { label: "Other", icon: "dots" },
    ],
  },
];

export const leadFormFields: LeadFormField[] = [
  {
    name: "firstName",
    label: "First name",
    type: "text",
    placeholder: "Enter your first name",
    validation: {
      required: true,
      message: "Please enter your first name",
    },
  },
  {
    name: "lastName",
    label: "Last name",
    type: "text",
    placeholder: "Enter your last name",
    validation: {
      required: true,
      message: "Please enter your last name",
    },
  },
  {
    name: "phone",
    label: "Phone number",
    type: "tel",
    placeholder: "Enter your phone number",
    validation: {
      required: true,
      pattern: /^[\d\s+()-]{7,20}$/,
      message: "Please enter a valid phone number",
    },
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "Enter your email address",
    validation: {
      required: true,
      pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Please enter a valid email address",
    },
  },
];

export const leadFormContent = {
  title: "Share your details and our team will be in touch",
  description:
    "Complete the form below and a member of the Meadow Bay team will contact you as soon as possible.",
};

export const successContent = {
  title: "Thank you for your enquiry",
  subtitle: "We've received your details",
  message:
    "A member of the Meadow Bay team will be in touch shortly to help you take the next step in your ownership journey. We look forward to welcoming you.",
};
