(function () {
  function Branch(name, commit) {
    this.name = name;
    this.commit = commit;
  }

  function Git(name) {
    this.lastCommitId = -1;
    this.name = name;
    const master = new Branch("master", null);
    this.branches = [master];
    this.HEAD = master;
  }

  function Commit(id, message, parent) {
    this.id = id;
    this.message = message;
    this.parent = parent;
  }

  Git.prototype.commit = function (message) {
    const commit = new Commit(++this.lastCommitId, message, this.HEAD.commit);
    this.HEAD.commit = commit;
    return commit;
  };

  Git.prototype.log = function () {
    const history = [];
    let current = this.HEAD.commit;
    while (current) {
      history.push(current);
      current = current.parent;
    }
    return history;
  };

  Git.prototype.checkout = function (branchName) {
    for (const branch of this.branches) {
      if (branch.name === branchName) {
        console.log(`Switched to existing Branch ${branchName}`);
        this.HEAD = branch;
        return this;
      }
    }

    const newBranch = new Branch(branchName, this.HEAD.commit);
    this.branches.push(newBranch);
    this.HEAD = newBranch;
    console.log(`Switched to new Branch ${branchName}`);
    return this;
  };

  // ------------------------ TESTS ----------------------------

  console.log("Git.log() test");
  const repo = new Git("test");

  // Commit on master
  repo.commit("Initial commit"); // ID: 0
  repo.commit("Change 1"); // ID: 1

  const log = repo.log();
  console.assert(log.length === 2, "Expected 2 commits");
  console.assert(log[0].id === 1, "First log entry should be commit 1");
  console.assert(log[1].id === 0, "Second log entry should be commit 0");
  console.assert(repo.HEAD.name === "master", "Should be on master");

  // Checkout to new branch
  repo.checkout("testing");
  console.assert(repo.HEAD.name === "testing", "Should be on testing");

  // Back to master
  repo.checkout("master");
  console.assert(repo.HEAD.name === "master", "Should be on master");

  // Again to testing
  repo.checkout("testing");
  console.assert(repo.HEAD.name === "testing", "Should be back on testing");

  console.log("Branches test");

  function historyToIdMapper(history) {
    return history.map((c) => c.id).join("-");
  }

  // Current branch: testing (shared history with master)
  repo.commit("Change 3"); // ID: 2 on testing

  console.assert(
    historyToIdMapper(repo.log()) === "2-1-0",
    "Testing branch should show 3 commits"
  );

  // Back to master (should not have Change 3)
  repo.checkout("master");
  console.assert(
    historyToIdMapper(repo.log()) === "1-0",
    "Master should have 2 commits only"
  );

  // Commit new change on master
  repo.commit("Change 4"); // ID: 3 on master
  console.assert(
    historyToIdMapper(repo.log()) === "3-1-0",
    "Master should now have 3 commits including Change 4"
  );

  // Confirm testing branch still has its own history
  repo.checkout("testing");
  console.assert(
    historyToIdMapper(repo.log()) === "2-1-0",
    "Testing branch should remain unchanged"
  );

  globalThis.Git = Git;
})();
