import TopicsList from "../TopicsList";
import { useState } from "react";

export default function TopicsListExample() {
  const [topics, setTopics] = useState([
    "Phương trình bậc nhất",
    "Hàm số bậc hai",
    "Hình học không gian",
  ]);

  const handleRemove = (index: number) => {
    setTopics(topics.filter((_, i) => i !== index));
  };

  return <TopicsList topics={topics} onRemoveTopic={handleRemove} />;
}
