export const campaigns = [
    {
        id: "1",
        category: "Education",
        title: "Orphan care essentials",
        description: "Support orphanages with monthly essentials. Every contribution makes a big difference.",
        longDescription: "Our Orphan Care Essentials campaign provides ongoing support to orphanages with monthly supplies including food, clothing, educational materials, and hygiene products. We work with local partners to ensure every child has access to safety, care, and opportunity for a brighter future.",
        raised: 2390,
        goal: 45000,
        image: "https://images.unsplash.com/photo-1503454532975-4486c44eef14?q=80&w=800&auto=format&fit=crop",
        alt: "Child smiling",
    },
    {
        id: "2",
        category: "Food Aid",
        title: "Infant nutrition help",
        description: "Supply baby food to struggling families. Every contribution makes a big difference.",
        longDescription: "Infant Nutrition Help ensures that families in crisis can feed their youngest children. We distribute formula, nutritious baby food, and support breastfeeding education. No child should go hungry in their first years of life.",
        raised: 26016,
        goal: 150000,
        image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=800&auto=format&fit=crop",
        alt: "Infant nutrition",
    },
    {
        id: "3",
        category: "Emergency",
        title: "Emergency medical rides",
        description: "Provide transport for medical emergencies. Every contribution makes a big difference.",
        longDescription: "When every minute counts, our Emergency Medical Rides program gets patients to hospitals quickly. We fund ambulances, fuel, and trained drivers in underserved areas so that critical care is never out of reach.",
        raised: 24580,
        goal: 150000,
        image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop",
        alt: "Emergency medical",
    },
];

export function getCampaignById(id) {
    return campaigns.find((c) => c.id === id) ?? null;
}
