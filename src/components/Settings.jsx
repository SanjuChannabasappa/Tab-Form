const Settings = ({ repo, setRepo }) => {
  const handleRadio = (val) => {
    const newRepo = { ...repo, setting: val };
    setRepo(newRepo);
  };

  console.log(repo.setting);

  return (
    <div className="profile-details">
      <div>
        <label> Dark : </label>
        <input
          type="radio"
          name="theme"
          checked={repo.setting === "dark"}
          onChange={(e) => {
            handleRadio("dark");
          }}
        />
      </div>
      <div>
        <label> Light : </label>
        <input
          type="radio"
          name="theme"
          checked={repo.setting === "light"}
          onChange={(e) => {
            handleRadio("light");
          }}
        />
      </div>
    </div>
  );
};

export default Settings;
