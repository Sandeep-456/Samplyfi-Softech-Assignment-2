const EditForm = () => {
  return (
    <form>
      <h3>Edit User</h3>
      <label>Name:</label>
      <input type="text" name="name" />
      <label>Username:</label>
      <input type="text" name="username" />
      <label>Email:</label>
      <input type="email" name="email" />
      <label>Phone:</label>
      <input type="text" name="phone" />
      <label>Company:</label>
      <input type="text" name="company" />
      <label>City:</label>
      <input type="text" name="city" />
      <button type="submit">Save</button>
    </form>
  );
};
