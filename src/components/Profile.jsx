const Profile = ({ repo, setRepo, errors }) => {
  const handleOnChange = (e, label) => {
    const newRepo = { ...repo, [label]: e.target.value };
    setRepo(newRepo);
  };

  return (
    <div className="profile-details">
      <div>
        <label> name : </label>
        <input
          type="text"
          name="name"
          vlaue={repo.name}
          onChange={(e) => {
            handleOnChange(e, "name");
          }}
        />
        {errors.name && <span style={{ color: "red" }}>{errors.name}</span>}
      </div>
      <div>
        <label> age : </label>
        <input
          type="number"
          name="age"
          vlaue={repo.age}
          onChange={(e) => {
            handleOnChange(e, "age");
          }}
        />
        {errors.age && <span style={{ color: "red" }}>{errors.age}</span>}
      </div>
      <div>
        <label> email : </label>
        <input
          type="text"
          name="email"
          vlaue={repo.email}
          onChange={(e) => {
            handleOnChange(e, "email");
          }}
        />
        {errors.email && <span style={{ color: "red" }}>{errors.email}</span>}
      </div>
    </div>
  );
};

export default Profile;
