from deepagents.backends import CompositeBackend, LocalShellBackend, FilesystemBackend, StateBackend
import os

def build_backend(shell=True):
    return CompositeBackend(
        default=LocalShellBackend(root_dir="/app/workspace", virtual_mode=True, env={"PATH": os.environ["PATH"], "HOME": "/app/home"})
        if shell else FilesystemBackend(root_dir="/app/workspace", virtual_mode=True),
        routes={
            "/skills/": FilesystemBackend(root_dir="/app/home/.agents/skills", virtual_mode=True),
            "/uploads/": FilesystemBackend(root_dir="/app/home/uploads", virtual_mode=True),
            "/artifacts/": StateBackend(),
        },
        artifacts_root="/artifacts/",
    )
