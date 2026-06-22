test("valid email with correct format", () => {
    //Assert
const email = "janedoe@email.com";
//Act
result = validateEmail(email);
//Assert
expect(result).toBe(true);
});


test("fetch user details"), () => {
    //Assert

}



describe('fetchUser()', () => {
  it('should return a user object with the name John', async () => {
    // 1. ARRANGE
    // Setup the expected output or any required test data
    const expectedUser = { name: "John" };

    // 2. ACT
    // Execute the async function and wait for the result
    const result = await fetchUser();

    // 3. ASSERT
    // Verify that the actual result matches the expected outcome
    expect(result).toEqual(expectedUser);
  });
});

test("")