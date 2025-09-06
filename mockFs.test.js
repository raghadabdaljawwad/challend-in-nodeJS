import fs from "fs";

jest.mock("fs");

test("mock fs.readFile", done => {
  fs.readFile.mockImplementation((path, cb) => cb(null, "hello"));

  fs.readFile("file.txt", (err, data) => {
    expect(data).toBe("hello");
    done();
  });
});
