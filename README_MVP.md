# Koru - Personalized Learning Platform MVP

A mobile-first learning platform for primary school children in Malaysia. Koru adapts to each child's learning pace and capabilities based on assessment results, with all materials aligned to Malaysia's KSSR curriculum.

## Theme Colors

- **Primary**: `#377272` (Dark Teal)
- **Secondary**: `#eff0ea` (Light Off-White)

## Features

✨ **Parent-Child Workflow** - Parents create accounts and set up their child's profile  
🎯 **Adaptive Learning** - Materials adapt based on child's assessment performance  
📚 **KSSR Aligned** - All content follows Malaysia's school curriculum standards  
📱 **Mobile-First** - Fully responsive design optimized for mobile devices  
🎓 **Assessment System** - Questionnaire to determine learning level  
⚡ **Fast & Lightweight** - Optimized for performance  
🔒 **Local Data Storage** - MVP uses browser localStorage (no backend required yet)

## User Flow

1. **Landing Page** - Welcome and introduction to Koru
2. **Parent Authentication** - Sign up / Login with email
3. **Child Profile Setup** - Add child's name, age, grade, and interests
4. **Assessment** - Child takes a quick questionnaire (Math, Language, Science)
5. **Personalized Dashboard** - Access to materials matched to their level
6. **Learning Materials** - Interactive content aligned with KSSR standards

## MVP Scope

- Parent authentication (local storage)
- Child profile creation
- Initial assessment (5 questions)
- 9 sample materials (3 levels × 3 subjects)
- Materials categorized by: Subject, Difficulty, KSSR Standard
- Mobile-responsive UI throughout
- No backend required (local storage MVP)

## Mobile-First Responsive Design

All components are built with mobile-first approach using Tailwind CSS breakpoints:

- **Mobile** (default): Full width, optimized for phones
- **Tablet** (`md:`): Adjusted spacing and sizing
- **Desktop** (`lg:`): Full layout with maximum container width

Key responsive features:
- Touch-friendly buttons and inputs
- Flexible grid layouts
- Adaptive typography
- Safe area padding on mobile

## Learning Materials

### Beginner Level (0-60% assessment score)
- Basic Numbers 1-10
- ABC Writing Practice
- Plants and Animals

### Intermediate Level (60-80% assessment score)
- Addition within 20
- Simple Sentences
- Water Cycle

### Advanced Level (80%+ assessment score)
- Multiplication Facts
- Story Writing
- Ecosystems

All materials reference KSSR standards (e.g., KSSR 1.1, KSSR L2.1, KSSR S5.1)

## Data Structure

### Parent Data (localStorage)
```json
{
  "email": "parent@example.com",
  "authenticated": true,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

### Child Profile (localStorage)
```json
{
  "name": "Muhammad",
  "age": "8",
  "grade": "3",
  "interests": ["Mathematics", "Science"],
  "createdAt": "2024-01-15T10:35:00Z"
}
```

### Assessment Results (localStorage)
```json
{
  "score": 4,
  "totalQuestions": 5,
  "percentage": 80,
  "level": "Advanced",
  "completedAt": "2024-01-15T10:40:00Z"
}
```

## Future Enhancements

- Backend API integration (Node.js, Django, FastAPI)
- User authentication (JWT, OAuth)
- Progress tracking and analytics
- Real interactive content (videos, quizzes)
- Parent dashboard to track child's progress
- Discussion forums for students
- Gamification (badges, leaderboards)
- More materials aligned to full KSSR curriculum
- Multiple languages support
- Offline support (PWA)

## Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [KSSR Curriculum Framework](https://www.moe.gov.my/)
- [React Documentation](https://react.dev)

## License

MIT License - Open for educational use

## Support

For issues or suggestions, please create an issue or contact the development team.

---

**Built for young learners in Malaysia** 🇲🇾  
Made with ❤️ for education
