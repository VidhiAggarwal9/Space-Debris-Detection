import matplotlib.pyplot as plt
import matplotlib.patches as patches

# -----------------------------
# Fig 1: Perspective view of glove modules
# -----------------------------
def fig1():
    fig, ax = plt.subplots(figsize=(6,6))
    ax.set_title("Fig.1: Multipurpose Glove - Module Layout", fontsize=12)
    
    # Glove outline
    glove = patches.FancyBboxPatch((1,1), 4, 6, boxstyle="Round,pad=0.3", edgecolor='black', facecolor='lightgray')
    ax.add_patch(glove)
    
    # Modules
    modules = {
        "Electric Shock": (2,6),
        "Laser System": (4,5),
        "Digital Clock": (3,3.5),
        "RGB Lights": (1.5,4),
        "White Light Beam": (4,2)
    }
    for name, (x,y) in modules.items():
        ax.plot(x, y, 'ro')
        ax.text(x+0.1, y, name, fontsize=9)
    
    ax.set_xlim(0,6)
    ax.set_ylim(0,8)
    ax.axis('off')
    plt.show()

# -----------------------------
# Fig 2: Cross-sectional view
# -----------------------------
def fig2():
    fig, ax = plt.subplots(figsize=(6,6))
    ax.set_title("Fig.2: Cross-Sectional View", fontsize=12)
    
    # Layers
    layers = [("Outer Layer", 'lightblue'), ("Insulation", 'orange'), ("Electrode", 'red')]
    for i, (name, color) in enumerate(layers):
        rect = patches.Rectangle((1, i*1.5+1), 4, 1.5, edgecolor='black', facecolor=color)
        ax.add_patch(rect)
        ax.text(5.2, i*1.5+1.75, name, fontsize=10)
    
    # Shield
    shield = patches.Rectangle((0.5, 1), 0.5, 4.5, edgecolor='black', facecolor='gray')
    ax.add_patch(shield)
    ax.text(-1, 3, "Retractable Shield", fontsize=10, rotation=90)
    
    ax.set_xlim(-1,6)
    ax.set_ylim(0,6)
    ax.axis('off')
    plt.show()

# -----------------------------
# Fig 3: Shield Stowed/Deployed
# -----------------------------
def fig3():
    fig, ax = plt.subplots(figsize=(6,6))
    ax.set_title("Fig.3: Retractable Shield", fontsize=12)
    
    # Glove
    glove = patches.Rectangle((2,2), 3, 5, edgecolor='black', facecolor='lightgray')
    ax.add_patch(glove)
    
    # Shield stowed
    stowed = patches.Rectangle((1.5,2), 0.5, 2, edgecolor='black', facecolor='gray', alpha=0.5)
    ax.add_patch(stowed)
    ax.text(1,2.5,"Stowed", fontsize=9)
    
    # Shield deployed
    deployed = patches.Rectangle((5,2), 0.5, 4, edgecolor='black', facecolor='gray', alpha=0.7)
    ax.add_patch(deployed)
    ax.text(5.6,4,"Deployed", fontsize=9)
    
    ax.set_xlim(0,7)
    ax.set_ylim(0,8)
    ax.axis('off')
    plt.show()

# -----------------------------
# Fig 4: Electrical Block Diagram
# -----------------------------
def fig4():
    fig, ax = plt.subplots(figsize=(8,6))
    ax.set_title("Fig.4: Electrical Block Diagram", fontsize=12)
    
    blocks = {
        "Power Supply": (1,5),
        "Control Unit": (4,5),
        "Sensors": (4,3),
        "Interlocks": (6,5),
        "Output Mechanisms": (8,4)
    }
    
    for name, (x,y) in blocks.items():
        rect = patches.Rectangle((x, y), 2,1, edgecolor='black', facecolor='lightgreen')
        ax.add_patch(rect)
        ax.text(x+0.3, y+0.35, name, fontsize=9)
    
    # Arrows between blocks
    ax.annotate("", xy=(4,5.5), xytext=(3,5.5), arrowprops=dict(arrowstyle="->"))
    ax.annotate("", xy=(6,5.5), xytext=(6.5,5.5), arrowprops=dict(arrowstyle="->"))
    ax.annotate("", xy=(8,4.5), xytext=(7,4.5), arrowprops=dict(arrowstyle="->"))
    
    ax.set_xlim(0,11)
    ax.set_ylim(0,8)
    ax.axis('off')
    plt.show()

# -----------------------------
# Fig 5: RGB Signaling Pattern
# -----------------------------
def fig5():
    fig, ax = plt.subplots(figsize=(8,4))
    ax.set_title("Fig.5: RGB Signaling Pattern", fontsize=12)
    
    # Example pattern
    time = [0,1,2,3,4,5,6]
    R = [1,0,1,0,1,0,1]
    G = [0,1,0,1,0,1,0]
    B = [0,0,1,1,0,0,1]
    
    ax.plot(time, R, 'r-o', label='Red')
    ax.plot(time, G, 'g-o', label='Green')
    ax.plot(time, B, 'b-o', label='Blue')
    
    ax.set_xlabel("Time (s)")
    ax.set_ylabel("Signal ON/OFF")
    ax.set_yticks([0,1])
    ax.set_yticklabels(["OFF","ON"])
    ax.legend()
    ax.grid(True)
    plt.show()

# -----------------------------
# Generate all figures
# -----------------------------
fig1()
fig2()
fig3()
fig4()
fig5()
