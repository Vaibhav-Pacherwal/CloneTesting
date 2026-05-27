import path from "path";
import { exec } from "child_process";
import { stderr, stdout } from "process";
import { error } from "console";

const repoURL = 'https://github.com/Vaibhav-Pacherwal/Basic-Docker-Application';

const cloneRepo = () => {
    try {
        const repoName = repoURL.split("/").pop().replace(".git", "");
        const uniqueFolder = `${repoName}-${Date.now()}`;
        const projectPath = path.join(
            process.cwd(),
            "repos",
            uniqueFolder
        );

        exec(`git clone ${repoURL} ${projectPath}`, 
            (stderr, stdout, err) => {
                if(err) {
                    console.log("ERROR:", error);
                    return;
                }
                console.log(stdout);
                console.log(stderr);
            }
        );

    } catch(err) {
        console.log(err);
    }
}

cloneRepo();