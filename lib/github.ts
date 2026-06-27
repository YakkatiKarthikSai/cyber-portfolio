export const githubConfig = {
    username: "YakkatiKarthikSai",

    profile: "https://github.com/YakkatiKarthikSai",

    api: "https://api.github.com/users/YakkatiKarthikSai",

    repos:
        "https://api.github.com/users/YakkatiKarthikSai/repos",
};

export async function getGithubProfile() {
    const res = await fetch(githubConfig.api, {
        next: {
            revalidate: 3600,
        },
    });

    if (!res.ok) {
        throw new Error("Unable to fetch GitHub profile");
    }

    return res.json();
}

export async function getRepositories() {
    const res = await fetch(githubConfig.repos, {
        next: {
            revalidate: 3600,
        },
    });

    if (!res.ok) {
        throw new Error("Unable to fetch repositories");
    }

    return res.json();
}