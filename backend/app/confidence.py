import torch
import torch.nn as nn

class ConfidenceModel(nn.Module):
    def __init__(self):
        super().__init__()
        self.linear = nn.Linear(3, 1)

    def forward(self, x):
        return torch.sigmoid(self.linear(x))

model = ConfidenceModel()

def compute_confidence(success_rate, votes, consistency):
    tensor = torch.tensor([[success_rate, votes, consistency]], dtype=torch.float32)
    with torch.no_grad():
        return float(model(tensor).item())
