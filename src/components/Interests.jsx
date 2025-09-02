const Interests = ({ repo, setRepo, errors }) => {
  const handleCheckBox = (e) => {
    console.log(e.target.checked);
    let newInterests = [...repo.interests];
    newInterests = e.target.checked
      ? [...newInterests, e.target.name]
      : newInterests.filter((i) => i != e.target.name);
    setRepo({ ...repo, interests: newInterests });
  };
  return (
    <div className="profile-details">
      <div>
        <label> music : </label>
        <input
          type="checkbox"
          name="music"
          checked={repo.interests.includes("music")}
          onChange={handleCheckBox}
        />
      </div>
      <div>
        <label> coding : </label>
        <input
          type="checkbox"
          name="coding"
          checked={repo.interests.includes("coding")}
          onChange={handleCheckBox}
        />
      </div>
      <div>
        <label> cricket : </label>
        <input
          type="checkbox"
          name="cricket"
          checked={repo.interests.includes("cricket")}
          onChange={handleCheckBox}
        />
      </div>
      {errors.interests && (
        <span style={{ color: "red" }}>{errors.interests}</span>
      )}
    </div>
  );
};

export default Interests;
