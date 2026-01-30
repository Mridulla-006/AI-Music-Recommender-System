#!/usr/bin/env python3
"""
Quick start script for MoodTunes AI Backend
"""

import subprocess
import sys
import os
from pathlib import Path

def check_virtual_env():
    """Check if virtual environment exists"""
    venv_path = Path("venv")
    if os.name == 'nt':  # Windows
        python_path = venv_path / "Scripts" / "python.exe"
        activate_script = venv_path / "Scripts" / "activate.bat"
    else:  # Unix/Linux/MacOS
        python_path = venv_path / "bin" / "python"
        activate_script = venv_path / "bin" / "activate"
    
    return venv_path.exists() and python_path.exists()

def main():
    print("🚀 MoodTunes AI Backend Launcher")
    print("=" * 40)
    
    # Check if virtual environment exists
    if not check_virtual_env():
        print("❌ Virtual environment not found!")
        print("Please run the installation first:")
        print("   python install.py")
        sys.exit(1)
    
    print("✅ Virtual environment found")
    
    # Activate virtual environment and run the app
    if os.name == 'nt':  # Windows
        cmd = "venv\\Scripts\\activate && python app.py"
    else:  # Unix/Linux/MacOS
        cmd = "source venv/bin/activate && python app.py"
    
    print("🔄 Starting Flask server...")
    print("📡 API will be available at: http://localhost:5000")
    print("🔍 Health check: http://localhost:5000/health")
    print("\n" + "=" * 40)
    
    try:
        subprocess.run(cmd, shell=True, check=True)
    except KeyboardInterrupt:
        print("\n\n👋 Server stopped by user")
    except subprocess.CalledProcessError as e:
        print(f"\n❌ Error starting server: {e}")
        print("Try running: python install.py")

if __name__ == "__main__":
    main()