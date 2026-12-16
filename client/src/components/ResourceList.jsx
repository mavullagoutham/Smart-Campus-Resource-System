import ResourceCard from "./ResourceCard";

const ResourceList = ({ resources }) => {
  if (!resources || resources.length === 0) {
    return <p className="empty-state">No resources found matching your criteria.</p>;
  }

  return (
    <div className="resource-grid">
      {resources.map((resource) => (
        <ResourceCard key={resource._id} resource={resource} />
      ))}
    </div>
  );
};

export default ResourceList;
