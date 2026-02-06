import os

IGNORE_DIRS = {".next", "node_modules", ".git"}
OUTPUT_FILE = "project-structure.md"


def generate_tree(path, prefix=""):
    tree = ""
    try:
        items = sorted(os.listdir(path))
    except PermissionError:
        return tree

    items = [item for item in items if item not in IGNORE_DIRS]

    for index, item in enumerate(items):
        full_path = os.path.join(path, item)
        connector = "└── " if index == len(items) - 1 else "├── "
        tree += f"{prefix}{connector}{item}\n"

        if os.path.isdir(full_path):
            extension = "    " if index == len(items) - 1 else "│   "
            tree += generate_tree(full_path, prefix + extension)

    return tree


def save_project_structure(root_dir):
    tree_output = f"# Project Folder Structure\n\n```text\n{root_dir}\n"
    tree_output += generate_tree(root_dir)
    tree_output += "```\n"

    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        f.write(tree_output)

    print(f"✅ Project structure saved to {OUTPUT_FILE}")


if __name__ == "__main__":
    project_root = os.getcwd()  # current directory
    save_project_structure(project_root)
