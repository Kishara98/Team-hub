import WelcomeChecklist from "./WelcomeChecklist";
import TeamCards from "./TeamCards";
import KnowledgeBase from "./KnowledgeBase";
import BuddyAssignment from "./BuddyAssignment";

const OnboardingHub = () => {
  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <WelcomeChecklist />
        <BuddyAssignment />
      </div>
      
      <TeamCards />
      
      <KnowledgeBase />
    </div>
  );
};

export default OnboardingHub;