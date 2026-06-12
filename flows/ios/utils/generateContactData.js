output.firstName = faker.name().firstName();
output.lastName = faker.name().lastName();
output.phone = faker.phoneNumber().cellPhone();
output.fullName = output.firstName + ' ' + output.lastName;
